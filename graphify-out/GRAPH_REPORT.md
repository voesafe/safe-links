# Graph Report - safe-links  (2026-12-28)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 89 nodes · 111 edges · 13 communities
- Extraction: 79% EXTRACTED · 21% INFERRED · 0% AMBIGUOUS · INFERRED: 23 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `625e4ab7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Auditoria de UX jul/2026 (header compacto, alvos 44px, focus-visible, sem bg fixed)
- Regras do Projeto (CLAUDE.md)
- Botões, Links e Redes
- Foto Hero (Aeronave)
- Capa, Avatar e Head do HTML
- app.js: Funções
- Identidade Visual SAFE
- Deploy e Domínio (README)
- CLAUDE.md — SAFE Links
- SAFE Links
- SAFE Links (link-in-bio page, @voesafe)
- CLAUDE.md (SAFE Links project rules)
- index.html (página link-in-bio)

## God Nodes (most connected - your core abstractions)
1. `index.html (página link-in-bio)` - 17 edges
2. `CLAUDE.md — SAFE Links` - 10 edges
3. `CLAUDE.md (SAFE Links project rules)` - 10 edges
4. `SAFE Links` - 8 edges
5. `Auditoria de UX jul/2026 (header compacto, alvos 44px, focus-visible, sem bg fixed)` - 7 edges
6. `styles.css` - 7 edges
7. `SAFE Links (link-in-bio page, @voesafe)` - 6 edges
8. `Seção Redes sociais` - 6 edges
9. `Seção Perfil (header)` - 6 edges
10. `Seção Links (nav Acessos rápidos)` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Badge de aviao no lugar de selo verificado falso` --references--> `index.html (página link-in-bio)`  [INFERRED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `Reveal gating via html.js (pagina visivel sem JS)` --references--> `index.html (página link-in-bio)`  [INFERRED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `Coluna mobile-first max-width 480px + guarda overflow-x` --references--> `styles.css`  [INFERRED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `WhatsApp Comercial +55 19 99600-7430` --references--> `index.html (página link-in-bio)`  [INFERRED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `Video da capa assets/hero-p-mentor.mp4 (OpenRouter/Kling, chave em openrouter-key.txt no .gitignore)` --references--> `index.html (página link-in-bio)`  [INFERRED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Decisoes de UX e visuais da bio** — claude_uxaudit, claude_revealgating, claude_planebadge, claude_iconpolicy, claude_visualflourishes [EXTRACTED 1.00]
- **Capa: foto fallback + vídeo + overlay** — index_cover_photo, index_cover_video, index_profile_header [EXTRACTED 1.00]
- **GitHub Pages deploy + custom domain** — readme_deploy, readme_domain [INFERRED 0.85]
- **Links rastreados por data-track em app.js** — index_whatsapp_comercial, index_site_cursos, index_youtube_button, index_banco_talentos, index_social_instagram, index_social_linkedin [INFERRED 0.85]

## Communities (13 total, 0 thin omitted)

### Community 0 - "Auditoria de UX jul/2026 (header compacto, alvos 44px, focus-visible, sem bg fixed)"
Cohesion: 0.40
Nodes (5): Politica de icones (glifos oficiais de marca + semanticos, tiles degrade SAFE), Badge de aviao no lugar de selo verificado falso, Reveal gating via html.js (pagina visivel sem JS), Propagacao de UTM para links voesafe (GA4), Auditoria de UX jul/2026 (header compacto, alvos 44px, focus-visible, sem bg fixed)

### Community 1 - "Regras do Projeto (CLAUDE.md)"
Cohesion: 0.43
Nodes (7): Campanha Black November encerrada 30/11/2026 (padrao reaproveitavel, tag pre-black-november), Tema claro SAFE (decisao visual, sem fundo escuro), Coluna mobile-first max-width 480px + guarda overflow-x, CTA Teorico Custo ZERO removido (ago/2026), Flourishes visuais (anel avatar, wa-sheen, flightpath, chip @voesafe), WhatsApp Comercial +55 19 99600-7430, styles.css

### Community 2 - "Botões, Links e Redes"
Cohesion: 0.18
Nodes (12): Botão Banco de Talentos (banco_talentos), Divisor trilha de voo (flightpath), Seção Links (nav Acessos rápidos), Botão Conheça nossos cursos (site_cursos), Botão Site oficial (topo) site_topo, Rede: Instagram (instagram), Rede: LinkedIn (linkedin), Rede: Site oficial (site_rodape) (+4 more)

### Community 3 - "Foto Hero (Aeronave)"
Cohesion: 0.32
Nodes (8): Tecnam P-Mentor training aircraft in flight, Aspirational aviation branding mood, Aircraft over hills and reservoir at golden hour, Hero cover behind link-in-bio profile, SAFE livery/branding on tail (blue S logo), Hero cover photo (hero-p-mentor.jpg), Brazilian registration PS-SFP, SAFE Escola de Aviação (flight school brand)

### Community 4 - "Capa, Avatar e Head do HTML"
Cohesion: 0.29
Nodes (8): assets/hero-p-mentor.jpg, assets/hero-p-mentor.mp4, Avatar logo SAFE, Capa: foto P-Mentor PS-SFP, Capa: vídeo em loop, Head: meta, Open Graph, canonical, fonte Manrope, Seção Perfil (header), Nome, badge avião, @voesafe e bio

### Community 5 - "app.js: Funções"
Cohesion: 0.29
Nodes (5): counterObserver, params, revealObserver, utms, year

### Community 6 - "Identidade Visual SAFE"
Cohesion: 0.40
Nodes (6): Link-in-Bio Profile Avatar, SAFE Escola de Aviacao Brand Identity, SAFE Logo Brandmark, SAFE Escola de Aviacao (Flight School), SAFE Color Palette (Navy, Blue, Teal), Stylized S Wave Symbol

### Community 7 - "Deploy e Domínio (README)"
Cohesion: 0.50
Nodes (4): GitHub Pages publish steps, Custom domain links.voesafe.com.br + DNS CNAME, safe_link_click tracking event (link_name, link_url), README.md — project overview

### Community 8 - "CLAUDE.md — SAFE Links"
Cohesion: 0.18
Nodes (10): Campanhas temporárias (histórico), CLAUDE.md — SAFE Links, Contatos de WhatsApp (1 número ativo), Manutenção deste arquivo, Modelos dos subagentes, Pendências conhecidas, Referência rápida de comandos Graphify, Regras de execução e segurança (+2 more)

### Community 9 - "SAFE Links"
Cohesion: 0.22
Nodes (8): Arquivos, Domínio, Links, Personalização por UTM, Publicar no GitHub Pages, Rastreamento, SAFE Links, Testar no computador

### Community 10 - "SAFE Links (link-in-bio page, @voesafe)"
Cohesion: 0.50
Nodes (4): Video da capa assets/hero-p-mentor.mp4 (OpenRouter/Kling, chave em openrouter-key.txt no .gitignore), Deploy GitHub Pages + links.voesafe.com.br (CNAME), Rejeitado pelo usuario: repaginada com capa 216px e CTA verde Comece aqui, SAFE Links (link-in-bio page, @voesafe)

### Community 11 - "CLAUDE.md (SAFE Links project rules)"
Cohesion: 0.83
Nodes (4): Regras de execucao e seguranca (mostrar comando antes de alterar arquivos), Uso obrigatorio do Graphify (graphify-out/), Modelos dos subagentes (Haiku busca, Sonnet resto, Opus conselheiro), CLAUDE.md (SAFE Links project rules)

### Community 12 - "index.html (página link-in-bio)"
Cohesion: 0.50
Nodes (4): Pendencias conhecidas (Forms publicos, analytics, stats dormentes), Placeholders GTM/GA4 e Meta Pixel, Rodapé (Campinas, São José dos Campos, copyright), index.html (página link-in-bio)

## Knowledge Gaps
- **17 isolated node(s):** `Politica de icones (glifos oficiais de marca + semanticos, tiles degrade SAFE)`, `Propagacao de UTM para links voesafe (GA4)`, `Placeholders GTM/GA4 e Meta Pixel`, `Rodapé (Campinas, São José dos Campos, copyright)`, `Botão Banco de Talentos (banco_talentos)` (+12 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 41 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `index.html (página link-in-bio)` connect `index.html (página link-in-bio)` to `Auditoria de UX jul/2026 (header compacto, alvos 44px, focus-visible, sem bg fixed)`, `Regras do Projeto (CLAUDE.md)`, `Botões, Links e Redes`, `Capa, Avatar e Head do HTML`, `app.js: Funções`, `SAFE Links (link-in-bio page, @voesafe)`, `CLAUDE.md (SAFE Links project rules)`?**
  _High betweenness centrality (0.250) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `index.html (página link-in-bio)` (e.g. with `Video da capa assets/hero-p-mentor.mp4 (OpenRouter/Kling, chave em openrouter-key.txt no .gitignore)` and `Badge de aviao no lugar de selo verificado falso`) actually correct?**
  _`index.html (página link-in-bio)` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Politica de icones (glifos oficiais de marca + semanticos, tiles degrade SAFE)`, `Propagacao de UTM para links voesafe (GA4)`, `Placeholders GTM/GA4 e Meta Pixel` to the rest of the system?**
  _17 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `Seção Perfil (header)` connect `Capa, Avatar e Head do HTML` to `Botões, Links e Redes`, `index.html (página link-in-bio)`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Why does `Seção Redes sociais` connect `Botões, Links e Redes` to `index.html (página link-in-bio)`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._