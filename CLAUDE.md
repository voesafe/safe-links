# CLAUDE.md — SAFE Links

Regras permanentes para qualquer trabalho neste projeto.
**Estas instruções têm prioridade sobre o comportamento padrão.**

---

## Sobre o projeto

Página **link-in-bio mobile-first** da **SAFE Escola de Aviação**, para uso na bio do Instagram (`@voesafe`). Reúne botões clicáveis que levam a WhatsApp, cursos, YouTube, redes sociais, etc. Substitui o antigo bio.site.

**Stack:** HTML + CSS + JavaScript puro (sem framework, sem build). Deploy via GitHub Pages (repo `github.com/voesafe/safe-links`), domínio `links.voesafe.com.br` (arquivo `CNAME` na raiz; DNS CNAME `links` → `voesafe.github.io` no Hostinger).

**Padrão visual (decisão):** tema **claro** SAFE — fundo claro (`--bg-top #eef3fa` → `--bg-bottom #f8fafc`), marinho (`--navy #142240`) só como cor de texto/acento, azul/teal da marca nos ícones e degradês. **Nada de fundo escuro.** Coluna central mobile-first com `max-width: 480px`. Colunas de grid usam `minmax(0, 1fr)` e o `body` tem `overflow-x: hidden` (guarda contra transbordo).

**Decisões de UX (auditoria jul/2026):**
- CTA da campanha (`teorico_zero`) em **verde sólido com texto branco** — único botão dominante; o comercial fica em card branco com ícone verde.
- Header compacto (capa `160px`, bio de 1 linha) para o CTA da campanha ficar **acima da dobra** no in-app browser do Instagram; cidades foram para o rodapé.
- `.reveal` só oculta com `html.js` (classe adicionada na 1ª linha do `app.js`) — **sem JS a página fica 100% visível** (nunca alterar isso para `.reveal` puro).
- Sem selo de "verificado" falso — o badge do nome é um **ícone de avião** (decolagem).
- `app.js` **propaga parâmetros UTM** da URL para os links de domínios `voesafe` (atribuição no GA4 do site); WhatsApp/Forms/redes não recebem UTM.
- Sem `background-attachment: fixed` (jank no iOS Safari). Alvos de toque ≥44px. `:focus-visible` com anel azul.
- **Flourishes visuais:** anel degradê azul→teal no avatar (estilo stories), brilho deslizante no CTA da campanha (`wa-sheen`, ~4,5s), trilha de voo pontilhada com aviãozinho como divisor antes das redes (`.flightpath`), `@voesafe` em chip, sombras em 2 camadas.
- **Ícones (decisão):** glifos **oficiais** para marcas (WhatsApp, YouTube, Instagram, LinkedIn — `svg.glyph`, preenchidos) e ícones semânticos para o resto (capelo = cursos, crachá = talentos, chave = SAFETEC). Tiles dos cards em **degradê SAFE (`#3d8fc2`→`#2f9d97`) com ícone branco**; hover aprofunda para navy→azul. Nunca voltar aos desenhos aproximados.

**Arquivos principais:**
- `index.html` — estrutura da página (perfil, links, redes, rodapé)
- `styles.css` — CSS mobile-first, tema claro (base = telefone; media queries só ampliam)
- `app.js` — classe `js` no `<html>` (gating do reveal), reveal ao rolar, contadores animados (dormentes), rastreamento `data-track`, personalização por UTM (`katoosh` altera o botão `teorico_zero`) e propagação de UTMs para links `voesafe`
- `assets/` — `logo-safe.png` (avatar/marca), `hero-p-mentor.jpg` (capa, aeronave Tecnam P-Mentor PS-SFP; otimizada p/ web ~1600px), `favicon.png` (512) e `apple-touch-icon.png` (180), gerados do logo
- `graphify-out/` — grafo de conhecimento do projeto (ver abaixo)

---

## Uso obrigatório do Graphify

Este projeto tem um grafo de conhecimento Graphify em `graphify-out/`. Use-o como fonte inicial de contexto.

1. **Antes de responder qualquer pergunta** sobre código, arquitetura, arquivos, funções ou fluxos: consulte o Graphify primeiro.
   → `/graphify query "sua pergunta"`

2. **Antes de fazer qualquer alteração no código**: consulte o Graphify para entender a estrutura atual e evitar mexer nos arquivos errados.
   → `/graphify query "onde fica X / o que depende de Y"`

3. **Sempre que alterar o código**: atualize o Graphify depois da alteração.
   → `/graphify --update` (reprocessa apenas arquivos novos ou modificados)

4. **Evite ler arquivos inteiros sem necessidade.** Use o Graphify primeiro para localizar os arquivos e trechos relevantes, economizando tokens.

5. **Priorize o Graphify como fonte inicial de contexto** para reduzir consumo de tokens.

---

## Regras de execução e segurança

- **Antes de rodar comandos de build, merge, instalação, atualização ou qualquer comando que altere arquivos**, mostre o comando exato que será executado e explique rapidamente o que ele faz.
- **Não apague, sobrescreva ou refaça arquivos sem necessidade.** Preserve o que já existe e altere apenas o necessário.

---

## Manutenção deste arquivo

**Sempre que fizer alterações relevantes** em arquitetura, fluxos, dependências, comandos, estrutura de pastas, padrões técnicos ou decisões importantes, **atualize este `CLAUDE.md`**.

---

## Referência rápida de comandos Graphify

| Objetivo | Comando |
|---|---|
| Perguntar sobre o código | `/graphify query "..."` |
| Traçar caminho entre dois conceitos | `/graphify path "A" "B"` |
| Explicar um nó/conceito | `/graphify explain "..."` |
| Atualizar o grafo após mudanças | `/graphify --update` |
| Reconstruir do zero | `/graphify .` |

---

## Contatos de WhatsApp (2 números ativos)

- **Campanha no ar (destaque máximo)** — botão `data-track="teorico_zero"` (`.link--wa .link--pulse`) → **+55 19 99600-7430**, msg "Quero o Teórico com Custo ZERO da SAFE e vim pelo Instagram". É a campanha ativa; deve ser o botão mais chamativo.
- **Comercial** — botão `data-track="whatsapp_comercial"` → **+55 12 99706-9562**, msg "Olá! Quero me tornar piloto na SAFE, vim pelo Instagram."
- UTM `?utm_source=katoosh` personaliza o botão da campanha (`teorico_zero`) em `app.js`.

## Pendências conhecidas

- Confirmar que os Google Forms (Banco de Talentos e SAFETEC) estão **publicados/aceitando respostas públicas** — o link do Banco de Talentos veio com `?usp=publish-editor` (link de edição); foi normalizado para `/viewform`.
- Analytics (GA4/GTM/Meta Pixel) ainda não instalados — placeholders no `<head>` do `index.html`.
- Bloco de estatísticas (horas de voo, anos, CIAC, frota) removido nesta fase — só botões. O código de contador em `app.js` está dormente, pronto se voltar.
