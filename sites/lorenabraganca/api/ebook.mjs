// Venda do ebook pelo Mercado Pago (13/12). A dona: "uma página pra eu vender meu ebook, com
// checkout pelo Mercado Pago", entrega por download automático.
//
// Uma função só, com quatro ações (?acao=):
//   info      GET   título e preço, para a página não ter o preço escrito em dois lugares
//   comprar   POST  {nome, email} -> cria a cobrança no Mercado Pago e devolve o link do checkout
//   situacao  GET   ?pedido=…     -> pergunta ao Mercado Pago se aquele pedido foi pago
//   baixar    GET   ?pedido=…     -> se foi pago, entrega o PDF
//   aviso     POST  o Mercado Pago chama sozinho quando um pagamento muda (notification_url)
//
// Segurança: o número do pedido é um UUID aleatório criado aqui, que só a pessoa que comprou
// recebe (vai na volta do checkout). Nada é liberado por confiar no que o navegador diz: o
// "pago" vem SEMPRE de uma consulta ao Mercado Pago com a chave dela (MP_ACCESS_TOKEN, nas
// variáveis da Vercel). O aviso do Mercado Pago só dispara essa consulta; ele em si não libera
// nada, então um aviso falso não adianta.
//
// O PDF fica em api/_ebook/, que a Vercel não publica como endereço; só esta função o lê
// (ver includeFiles no vercel.json desta pasta).
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { faltando, responder, lerCorpo, redis, avisar } from "./_lib.mjs";

// ---- o que se vende: trocar aqui quando ela mandar nome e preço ----
const EBOOK = {
  titulo: "Ebook — Muse da Meta na prática",
  preco: 12.9,            // em reais (13/12: R$ 12,90)
  arquivo: "ebook.pdf",   // dentro de api/_ebook/
  nomeDoArquivo: "muse-da-meta-na-pratica.pdf", // o nome com que baixa no aparelho da pessoa
};
const LIMITE_DE_DOWNLOADS = 20;
const SITE = (process.env.SITE_URL || "https://www.lorenabraganca.com.br").replace(/\/+$/, "");
const TOKEN = process.env.MP_ACCESS_TOKEN || "";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const chave = (ref) => "ebook:pedido:" + ref;
const linha = (v, max) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

async function mp(caminho, opcoes = {}) {
  const r = await fetch("https://api.mercadopago.com" + caminho, {
    ...opcoes,
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json", ...(opcoes.headers || {}) },
  });
  const corpo = await r.json().catch(() => null);
  if (!r.ok) throw new Error(`Mercado Pago respondeu ${r.status}: ${JSON.stringify(corpo).slice(0, 300)}`);
  return corpo;
}

async function lerPedido(ref) {
  const [v] = await redis(["GET", chave(ref)]);
  return v ? JSON.parse(v) : null;
}
async function gravarPedido(ref, p) {
  await redis(["SET", chave(ref), JSON.stringify(p), "EX", 60 * 60 * 24 * 400], ["ZADD", "ebook:pedidos", p.criado_em || Date.now(), ref]);
}

/** Pergunta ao Mercado Pago se o pedido tem pagamento aprovado; marca e avisa na primeira vez. */
async function conferir(ref, pagamento) {
  const pedido = await lerPedido(ref);
  if (!pedido) return null;
  if (pedido.pago_em) return pedido;
  let aprovado = pagamento && pagamento.status === "approved" && pagamento.external_reference === ref ? pagamento : null;
  if (!aprovado) {
    const busca = await mp(`/v1/payments/search?external_reference=${encodeURIComponent(ref)}&sort=date_created&criteria=desc`);
    aprovado = (busca.results || []).find((x) => x.status === "approved") || null;
    pedido.ultimo_status = (busca.results || [])[0]?.status || pedido.ultimo_status || "sem pagamento";
  }
  if (aprovado) {
    // o valor pago tem de ser o do ebook (ninguém troca o preço no caminho)
    if (Number(aprovado.transaction_amount) + 0.001 < EBOOK.preco) {
      console.warn("pagamento aprovado com valor menor que o preço:", aprovado.id, aprovado.transaction_amount);
      return pedido;
    }
    pedido.pago_em = Date.now();
    pedido.pagamento_id = aprovado.id;
    pedido.valor = aprovado.transaction_amount;
    pedido.ultimo_status = "approved";
    await gravarPedido(ref, pedido);
    try {
      await avisar({ titulo: "Venda do ebook! 🎉", corpo: `${pedido.nome} comprou por R$ ${Number(aprovado.transaction_amount).toFixed(2).replace(".", ",")}`, url: "/adm/", tag: "ebook-" + ref });
    } catch (e) { console.warn("venda gravada, mas o aviso falhou:", e.message); }
  } else {
    await gravarPedido(ref, pedido);
  }
  return pedido;
}

export default async function handler(req, res) {
  const acao = String(req.query?.acao || "");

  if (acao === "info") {
    res.setHeader("Cache-Control", "public, max-age=60");
    return responder(res, 200, { titulo: EBOOK.titulo, preco: EBOOK.preco, vendaLigada: !!TOKEN });
  }

  if (faltando().length) return responder(res, 503, { erro: "O banco ainda não foi ligado." });

  if (acao === "comprar") {
    if (req.method !== "POST") return responder(res, 405, { erro: "Use POST." });
    if (!TOKEN) return responder(res, 503, { erro: "A venda ainda não foi ligada ao Mercado Pago." });
    const d = lerCorpo(req);
    const nome = linha(d.nome, 80), email = linha(d.email, 120).toLowerCase();
    if (nome.length < 2) return responder(res, 400, { erro: "Escreva o seu nome." });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return responder(res, 400, { erro: "Confira o seu e-mail." });
    const ref = crypto.randomUUID();
    const volta = `${SITE}/ebook/?pedido=${ref}`;
    try {
      const pref = await mp("/checkout/preferences", {
        method: "POST",
        headers: { "X-Idempotency-Key": ref },
        body: JSON.stringify({
          items: [{ id: "ebook", title: EBOOK.titulo, quantity: 1, unit_price: EBOOK.preco, currency_id: "BRL" }],
          payer: { name: nome, email },
          external_reference: ref,
          back_urls: { success: volta, pending: volta, failure: volta + "&falhou=1" },
          auto_return: "approved",
          notification_url: `${SITE}/api/ebook?acao=aviso`,
          statement_descriptor: "LORENABRAGANCA",
        }),
      });
      await gravarPedido(ref, { nome, email, criado_em: Date.now(), preferencia: pref.id, downloads: 0 });
      return responder(res, 200, { pedido: ref, checkout: pref.init_point });
    } catch (e) {
      console.error("não criou a cobrança:", e.message);
      return responder(res, 502, { erro: "Não consegui abrir o pagamento agora. Tente de novo em instantes." });
    }
  }

  if (acao === "situacao" || acao === "baixar") {
    const ref = String(req.query?.pedido || "");
    if (!UUID.test(ref)) return responder(res, 400, { erro: "Pedido inválido." });
    if (!TOKEN) return responder(res, 503, { erro: "A venda ainda não foi ligada ao Mercado Pago." });
    let pedido;
    try { pedido = await conferir(ref); } catch (e) { console.error(e.message); return responder(res, 502, { erro: "Não consegui confirmar com o Mercado Pago agora." }); }
    if (!pedido) return responder(res, 404, { erro: "Pedido não encontrado." });
    if (acao === "situacao") return responder(res, 200, { pago: !!pedido.pago_em, status: pedido.ultimo_status || "aguardando", nome: pedido.nome.split(" ")[0] });

    if (!pedido.pago_em) return responder(res, 402, { erro: "O pagamento ainda não foi confirmado." });
    if ((pedido.downloads || 0) >= LIMITE_DE_DOWNLOADS) return responder(res, 429, { erro: "Este pedido já atingiu o limite de downloads. Fale comigo no WhatsApp." });
    let pdf;
    try { pdf = await fs.readFile(path.join(process.cwd(), "api", "_ebook", EBOOK.arquivo)); }
    catch { return responder(res, 503, { erro: "O arquivo ainda não está no site. A Lorena vai te enviar por e-mail." }); }
    pedido.downloads = (pedido.downloads || 0) + 1;
    await gravarPedido(ref, pedido);
    res.statusCode = 200;
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${EBOOK.nomeDoArquivo}"`);
    return res.end(pdf);
  }

  if (acao === "aviso") {
    // O Mercado Pago manda {type:"payment", data:{id}} no corpo ou ?topic=payment&id=… na URL.
    // Responde 200 sempre que entendeu, senão ele tenta de novo por dias.
    if (!TOKEN) return responder(res, 200, { ok: true });
    const d = lerCorpo(req);
    const tipo = d.type || d.topic || req.query?.type || req.query?.topic;
    const id = d.data?.id || req.query?.["data.id"] || req.query?.id;
    if (tipo !== "payment" || !/^\d+$/.test(String(id || ""))) return responder(res, 200, { ok: true });
    try {
      const pag = await mp(`/v1/payments/${id}`);
      if (pag.external_reference && UUID.test(pag.external_reference)) await conferir(pag.external_reference, pag);
    } catch (e) { console.error("aviso do Mercado Pago:", e.message); return responder(res, 500, { erro: "tente de novo" }); }
    return responder(res, 200, { ok: true });
  }

  return responder(res, 404, { erro: "Ação desconhecida." });
}
