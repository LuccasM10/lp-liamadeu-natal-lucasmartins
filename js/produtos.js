/* ============================================================
   STATUS DOS PRODUTOS — único arquivo a mexer durante as vendas.
   Valores possíveis:
     "disponivel"  → normal (sem selo)
     "ultimas"     → selo "Últimas unidades"
     "esgotado"    → selo "Esgotado", foto apagada e botão desligado
   ============================================================ */
window.STATUS_PRODUTOS = {
  "chocotone-tradicional":    "esgotado",
  "chocotone-recheado":       "esgotado",
  "panetone-frutas":          "esgotado",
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
  "chocotone-tradicional": ["Mini", "Médio", "Grande"],
  "chocotone-recheado":    ["Mini", "Médio", "Grande"],
  "panetone-frutas":       ["Mini", "Médio", "Grande"]
};

/* ============================================================
   OPÇÃO ESGOTADA — para cards com "Opção A / Opção B".
   Use o começo do título da opção, antes do "·" ("Opção A").
   Balão ESGOTADO ao lado do título; se todas as opções do card
   acabarem, o botão do card também fica desligado.
   Para voltar a vender, apague a opção (ou a linha do produto).
   ============================================================ */
window.OPCOES_ESGOTADAS = {
  "caixa-pequena": ["Opção A", "Opção B"]   /* 4 docinhos e Slice Brownie */
};

/* Seção Empresas (Slice Brownie corporativo): true = balão ESGOTADO
   nos preços da tabela e botão de orçamento desligado. false = à venda. */
window.EMPRESAS_ESGOTADO = true;

/* WhatsApp da loja (somente números, com 55 + DDD) */
window.WHATSAPP_LOJA = "5545999127938";

/* Pixel da Meta da cliente (ID público, não é segredo). Deixe "" para desligar. */
window.PIXEL_META = "770788190318398";
