/* ============================================================
   STATUS DOS PRODUTOS — único arquivo a mexer durante as vendas.
   Valores possíveis:
     "disponivel"  → normal (sem selo)
     "ultimas"     → selo "Últimas unidades"
     "esgotado"    → selo "Esgotado", foto apagada e botão desligado
   ============================================================ */
window.STATUS_PRODUTOS = {
  "chocotone-tradicional":    "disponivel",
  "chocotone-recheado":       "disponivel",
  "panetone-frutas":          "disponivel",
  "banoffee":                 "disponivel",
  "brulee":                   "disponivel",
  "torta-chocolate-maracuja": "disponivel",
  "memoria":                  "disponivel",
  "pave":                     "disponivel",
  "mousse-duo":               "disponivel",
  "max-brownie":              "disponivel",
  "bolachinhas":              "esgotado",
  "guirlanda-brigadeiro":     "disponivel",
  "caixa-pequena":            "disponivel",
  "caixa-presenteavel":       "disponivel",
  "caixa-grande":             "disponivel"
};

/* ============================================================
   TAMANHO ESGOTADO — quando só um tamanho acabou e o resto do
   card continua à venda. Use o nome do tamanho como aparece na
   tabela de preços ("Mini", "Médio", "Grande").
   Para voltar a vender, apague a linha do produto.
   ============================================================ */
window.TAMANHOS_ESGOTADOS = {
  "chocotone-tradicional": ["Grande"],
  "chocotone-recheado":    ["Grande"],
  "panetone-frutas":       ["Grande"]
};

/* WhatsApp da loja (somente números, com 55 + DDD) */
window.WHATSAPP_LOJA = "5545999127938";

/* Pixel da Meta da cliente (ID público, não é segredo). Deixe "" para desligar. */
window.PIXEL_META = "770788190318398";
