# CLAUDE.md — SAFE Links

Regras permanentes para qualquer trabalho neste projeto.
**Estas instruções têm prioridade sobre o comportamento padrão.**

---

## Sobre o projeto

Página **link-in-bio mobile-first** da **SAFE Escola de Aviação**, para uso na bio do Instagram (`@voesafe`). Reúne botões clicáveis que levam a WhatsApp, cursos, YouTube, redes sociais, etc. Substitui o antigo bio.site.

**Stack:** HTML + CSS + JavaScript puro (sem framework, sem build). Deploy via GitHub Pages (repo `github.com/voesafe/safe-links`), domínio `links.voesafe.com.br` (arquivo `CNAME` na raiz; DNS CNAME `links` → `voesafe.github.io` no Hostinger).

**Padrão visual (decisão):** tema **claro** SAFE — fundo claro (`--bg-top #eef3fa` → `--bg-bottom #f8fafc`), marinho (`--navy #142240`) só como cor de texto/acento, azul/teal da marca nos ícones e degradês. **Nada de fundo escuro.** Coluna central mobile-first com `max-width: 480px`. Colunas de grid usam `minmax(0, 1fr)` e o `body` tem `overflow-x: hidden` (guarda contra transbordo).

**Decisões de UX (auditoria jul/2026):**
- Header compacto (capa `160px`, bio de 1 linha); cidades foram para o rodapé.
- **Rejeitado pelo usuário (nov/2026):** repaginada com capa 216px de cantos arredondados, CTA verde grande "Comece aqui" e rótulo "Explore a SAFE". Foi revertida; o visual anterior é o preferido. Não repetir essa direção.
- `.reveal` só oculta com `html.js` (classe adicionada na 1ª linha do `app.js`) — **sem JS a página fica 100% visível** (nunca alterar isso para `.reveal` puro). O reveal é uma animação (`reveal-in`) com a propriedade `translate`, **não** `transform`: o `transform` fica livre para o `:active`/`:hover` dos `.link` (antes o toque não respondia porque `.is-visible` fixava `transform`).
- Sem selo de "verificado" falso — o badge do nome é um **ícone de avião** (decolagem).
- `app.js` **propaga parâmetros UTM** da URL para os links de domínios `voesafe` (atribuição no GA4 do site); WhatsApp/Forms/redes não recebem UTM.
- Sem `background-attachment: fixed` (jank no iOS Safari). Alvos de toque ≥44px. `:focus-visible` com anel azul.
- **Flourishes visuais:** anel degradê azul→teal no avatar (estilo stories), brilho deslizante no CTA da campanha (`wa-sheen`, ~4,5s), trilha de voo pontilhada com aviãozinho como divisor antes das redes (`.flightpath`), `@voesafe` em chip, sombras em 2 camadas.
- **Ícones (decisão):** glifos **oficiais** para marcas (WhatsApp, YouTube, Instagram, LinkedIn — `svg.glyph`, preenchidos) e ícones semânticos para o resto (capelo = cursos, crachá = talentos). Tiles dos cards em **degradê SAFE (`#3d8fc2`→`#2f9d97`) com ícone branco**; hover aprofunda para navy→azul. Nunca voltar aos desenhos aproximados.

**Arquivos principais:**
- `index.html` — estrutura da página (perfil, links, redes, rodapé)
- `styles.css` — CSS mobile-first, tema claro (base = telefone; media queries só ampliam)
- `app.js` — classe `js` no `<html>` (gating do reveal), reveal ao rolar, contadores animados (dormentes), rastreamento `data-track`, personalização por UTM (`katoosh` altera o botão `teorico_zero`) e propagação de UTMs para links `voesafe`
- `assets/hero-p-mentor.mp4` — vídeo da capa (5s, gerado por image-to-video via OpenRouter/Kling a partir da foto, 960px, ~370KB, loop ida-e-volta, sem áudio). Tag `<video class="profile__cover-video">` sobre a foto (fallback); escondido com `prefers-reduced-motion`. Chave do OpenRouter fica em `openrouter-key.txt` (no `.gitignore`, nunca versionar).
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

## Campanhas temporárias (histórico)

**Black November (nov/2026) — ENCERRADA em 30/11/2026.** Foi uma exceção temporária à regra de tema claro (preto + dourado, faixa animada e card CTA → `voesafe.com.br/black-november/`), isolada em `black-november.css` e num atributo `data-campanha` no `<html>`. O layout normal foi restaurado com `git checkout pre-black-november -- index.html` e o CSS da campanha foi apagado. A versão da campanha continua no histórico do git (commit `aa71f11`) e a tag `pre-black-november` (`a5fb04c`) marca o visual normal.

**Padrão para próximas campanhas (reaproveitável):** CSS num arquivo próprio escopado por `html[data-campanha="..."]`, blocos exclusivos com classe `*-only` escondidos por `html:not([data-campanha="..."]) .x-only`, e uma tag git `pre-<campanha>` antes de começar. Assim desligar = remover o atributo (ou restaurar `index.html` pela tag). O `styles.css` nunca recebe estilo de campanha.

## Contatos de WhatsApp (1 número ativo)

- **Comercial** — botão `data-track="whatsapp_comercial"` → **+55 19 99600-7430**, msg "Olá! Quero me tornar piloto na SAFE, vim pelo Instagram." (Trocado em 28/12/2026; antes era +55 12 99706-9562.)

**Removido (ago/2026):** o CTA da campanha "Teórico com Custo ZERO" (`data-track="teorico_zero"`, WhatsApp +55 19 99600-7430) foi retirado do `index.html` a pedido — campanha encerrada. A personalização por UTM `?utm_source=katoosh` que alterava esse botão também foi removida do `app.js`. As classes CSS `.link--wa`/`.link--pulse`/`wa-sheen` em `styles.css` ficaram sem uso (não removidas).

**Removido (28/12/2026):** o botão "Trabalhe na SAFETEC" (`data-track="safetec"`, Google Forms) foi retirado do `index.html` a pedido.

## Pendências conhecidas

- Confirmar que o Google Forms do Banco de Talentos está **publicado/aceitando respostas públicas** — o link veio com `?usp=publish-editor` (link de edição); foi normalizado para `/viewform`.
- Analytics (GA4/GTM/Meta Pixel) ainda não instalados — placeholders no `<head>` do `index.html`.
- Bloco de estatísticas (horas de voo, anos, CIAC, frota) removido nesta fase — só botões. O código de contador em `app.js` está dormente, pronto se voltar.

## Modelos dos subagentes

Ao abrir qualquer subagente (ferramenta Agent), defina o parâmetro `model` explicitamente. Sem ele, o subagente herda o modelo da sessão, que costuma ser mais caro do que o necessário.

- **Haiku** (`model: "haiku"`): só busca, listagem e conferência simples. Exemplos: achar onde algo é usado, listar arquivos, checar se um texto existe, conferir um valor.
- **Sonnet** (`model: "sonnet"`): todo o resto. Escrever e editar código, rodar testes, varreduras com muitas regras, correções, documentação.
- **Opus** (`model: "opus"`): só como conselheiro, em decisões ou revisões importantes. Exemplos: revisar um diff grande antes de aceitar, avaliar uma escolha de arquitetura, mexer em regra de negócio, dinheiro, permissões, segurança ou migrações de banco. Não usar o tempo todo.

Por quê: o Haiku erra mais em tarefa com muitas regras (varreduras de 30+ casos, edição em dezenas de arquivos), então não o use nelas. O Opus só vale onde o custo compensa.

Outras regras:
- Não delegue o que se resolve em poucas chamadas. Subagente só para trabalho independente, paralelo ou que exija ler muitos arquivos.
- Ao delegar, escreva um briefing completo: objetivo, o que já foi descartado e quais arquivos olhar. O subagente só conhece o que está no briefing.
- Ao terminar, resuma o resultado em poucas linhas, sem colar a saída inteira do subagente.
- Se o usuário pedir um modelo específico para uma tarefa, a instrução dele vale mais que esta regra.
