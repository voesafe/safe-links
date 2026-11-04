# Graph Report - .  (2026-11-04)

## Corpus Check
- 3 files · ~14,947 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 66 nodes · 77 edges · 9 communities
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Links, Rastreamento e Ícones|Links, Rastreamento e Ícones]]
- [[_COMMUNITY_Campanha Black November|Campanha Black November]]
- [[_COMMUNITY_Capa Foto da Aeronave|Capa: Foto da Aeronave]]
- [[_COMMUNITY_Perfil e Capa em Vídeo|Perfil e Capa em Vídeo]]
- [[_COMMUNITY_Regras do Projeto (CLAUDE.md)|Regras do Projeto (CLAUDE.md)]]
- [[_COMMUNITY_app.js Funções|app.js: Funções]]
- [[_COMMUNITY_Identidade Visual SAFE|Identidade Visual SAFE]]
- [[_COMMUNITY_UX, Reveal e UTM|UX, Reveal e UTM]]
- [[_COMMUNITY_Deploy e Domínio|Deploy e Domínio]]

## God Nodes (most connected - your core abstractions)
1. `index.html (pagina link-in-bio)` - 13 edges
2. `Nav Links (acessos rapidos)` - 9 edges
3. `SAFE Links (link-in-bio page, @voesafe)` - 5 edges
4. `app.js` - 5 edges
5. `SAFE Logo Brandmark` - 4 edges
6. `CLAUDE.md (SAFE Links project rules)` - 4 edges
7. `Secao Perfil (capa, avatar, nome, @voesafe, bio)` - 4 edges
8. `README.md — project overview` - 3 edges
9. `Hero cover photo (hero-p-mentor.jpg)` - 3 edges
10. `Tecnam P-Mentor training aircraft in flight` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Politica de icones (glifos oficiais de marca + semanticos, tiles degrade SAFE)` --rationale_for--> `Nav Links (acessos rapidos)`  [INFERRED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `CTA Teorico Custo ZERO removido (ago/2026)` --references--> `index.html (pagina link-in-bio)`  [EXTRACTED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `CLAUDE.md (SAFE Links project rules)` --references--> `black-november.css`  [EXTRACTED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `SAFE Links (link-in-bio page, @voesafe)` --references--> `index.html (pagina link-in-bio)`  [EXTRACTED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `Reveal gating via html.js (pagina visivel sem JS)` --references--> `app.js`  [EXTRACTED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Black November temporary campaign switch** — index_datacampanha, index_bnonly, index_bnticker, index_bncta, black_november_css, index_seometa [INFERRED 0.85]
- **Tracked link buttons in Links nav** — index_whatsappcomercial, index_sitecursos, index_youtube, index_bancotalentos, index_safetec, index_datatrack [EXTRACTED 0.95]
- **GitHub Pages deploy + custom domain** — claude_deploy, readme_deploy, readme_domain [INFERRED 0.85]

## Communities (9 total, 0 thin omitted)

### Community 0 - "Links, Rastreamento e Ícones"
Cohesion: 0.22
Nodes (11): Politica de icones (glifos oficiais de marca + semanticos, tiles degrade SAFE), Pendencias conhecidas (Forms publicos, analytics, stats dormentes), WhatsApp Comercial +55 12 99706-9562, Placeholders GTM/GA4/Meta Pixel no head, Botao banco_talentos (Google Forms), Rastreamento data-track nos links, Nav Links (acessos rapidos), Botao safetec (Google Forms, vagas manutencao) (+3 more)

### Community 1 - "Campanha Black November"
Cohesion: 0.25
Nodes (9): black-november.css, Flourishes visuais (anel avatar, wa-sheen, flightpath, chip @voesafe), index.html (pagina link-in-bio), CTA Black November (data-track=black_november -> voesafe.com.br/black-november), Blocos bn-only (campanha temporaria Black November), Faixa animada bn-ticker (Black November), Switch data-campanha=black-november (html), Trilha de voo decorativa (flightpath) (+1 more)

### Community 2 - "Capa: Foto da Aeronave"
Cohesion: 0.32
Nodes (8): Tecnam P-Mentor training aircraft in flight, Aspirational aviation branding mood, Aircraft over hills and reservoir at golden hour, Hero cover behind link-in-bio profile, SAFE livery/branding on tail (blue S logo), Hero cover photo (hero-p-mentor.jpg), Brazilian registration PS-SFP, SAFE Escola de Aviação (flight school brand)

### Community 3 - "Perfil e Capa em Vídeo"
Cohesion: 0.25
Nodes (8): assets/hero-p-mentor.jpg, assets/hero-p-mentor.mp4, Badge de aviao no lugar de selo verificado falso, Capa: imagem hero + video hero-p-mentor (autoplay muted loop), Secao Perfil (capa, avatar, nome, @voesafe, bio), Meta SEO/Open Graph temporarios Black November, Botao site_cursos (voesafe.com.br), Link site_topo (Site oficial voesafe.com.br)

### Community 4 - "Regras do Projeto (CLAUDE.md)"
Cohesion: 0.25
Nodes (8): CLAUDE.md (SAFE Links project rules), Regras de execucao e seguranca (mostrar comando antes de alterar arquivos), Deploy GitHub Pages + links.voesafe.com.br (CNAME), Uso obrigatorio do Graphify (graphify-out/), Tema claro SAFE (decisao visual, sem fundo escuro), Coluna mobile-first max-width 480px + guarda overflow-x, SAFE Links (link-in-bio page, @voesafe), styles.css

### Community 5 - "app.js: Funções"
Cohesion: 0.29
Nodes (5): counterObserver, params, revealObserver, utms, year

### Community 6 - "Identidade Visual SAFE"
Cohesion: 0.40
Nodes (6): Link-in-Bio Profile Avatar, SAFE Escola de Aviacao Brand Identity, SAFE Logo Brandmark, SAFE Escola de Aviacao (Flight School), SAFE Color Palette (Navy, Blue, Teal), Stylized S Wave Symbol

### Community 7 - "UX, Reveal e UTM"
Cohesion: 0.50
Nodes (5): app.js, Reveal gating via html.js (pagina visivel sem JS), CTA Teorico Custo ZERO removido (ago/2026), Propagacao de UTM para links voesafe (GA4), Auditoria de UX jul/2026 (header compacto, alvos 44px, focus-visible, sem bg fixed)

### Community 8 - "Deploy e Domínio"
Cohesion: 0.50
Nodes (4): README.md — project overview, GitHub Pages publish steps, Custom domain links.voesafe.com.br + DNS CNAME, safe_link_click tracking event (link_name, link_url)

## Knowledge Gaps
- **19 isolated node(s):** `SAFE Color Palette (Navy, Blue, Teal)`, `Link-in-Bio Profile Avatar`, `GitHub Pages publish steps`, `Custom domain links.voesafe.com.br + DNS CNAME`, `safe_link_click tracking event (link_name, link_url)` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `index.html (pagina link-in-bio)` connect `Campanha Black November` to `Links, Rastreamento e Ícones`, `Perfil e Capa em Vídeo`, `Regras do Projeto (CLAUDE.md)`, `UX, Reveal e UTM`?**
  _High betweenness centrality (0.277) - this node is a cross-community bridge._
- **Why does `Nav Links (acessos rapidos)` connect `Links, Rastreamento e Ícones` to `Campanha Black November`, `Perfil e Capa em Vídeo`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Why does `SAFE Links (link-in-bio page, @voesafe)` connect `Regras do Projeto (CLAUDE.md)` to `Campanha Black November`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `SAFE Logo Brandmark` (e.g. with `Link-in-Bio Profile Avatar` and `SAFE Escola de Aviacao Brand Identity`) actually correct?**
  _`SAFE Logo Brandmark` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `SAFE Color Palette (Navy, Blue, Teal)`, `Link-in-Bio Profile Avatar`, `GitHub Pages publish steps` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._