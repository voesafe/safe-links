# Graph Report - .  (2026-07-19)

## Corpus Check
- 3 files · ~14,045 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 57 nodes · 78 edges · 7 communities
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.87)
- Token cost: 47,622 input · 8,403 output

## Community Hubs (Navigation)
- [[_COMMUNITY_CLAUDE.md — SAFE Links (regras do projeto)|CLAUDE.md — SAFE Links (regras do projeto)]]
- [[_COMMUNITY_Propagação de UTMs para links voesafe (atrib|Propagação de UTMs para links voesafe (atrib]]
- [[_COMMUNITY_app.js|app.js]]
- [[_COMMUNITY_Tecnam P-Mentor training aircraft in flight|Tecnam P-Mentor training aircraft in flight]]
- [[_COMMUNITY_UTM katoosh personaliza o botão teorico_zero|UTM katoosh personaliza o botão teorico_zero]]
- [[_COMMUNITY_Link-in-Bio Profile Avatar|Link-in-Bio Profile Avatar]]
- [[_COMMUNITY_Deploy GitHub Pages voesafesafe-links + CN|Deploy: GitHub Pages voesafe/safe-links + CN]]

## God Nodes (most connected - your core abstractions)
1. `index.html — página link-in-bio SAFE` - 19 edges
2. `CLAUDE.md — SAFE Links (regras do projeto)` - 8 edges
3. `Decisões de UX — auditoria jul/2026` - 8 edges
4. `Header de perfil compacto (capa 160px, avatar, nome, @voesafe, bio 1 linha)` - 6 edges
5. `SAFE Logo Brandmark` - 4 edges
6. `Contatos de WhatsApp (campanha 19 99600-7430 / comercial 12 99706-9562)` - 4 edges
7. `Pendências conhecidas (Forms públicos, analytics, contadores dormentes)` - 4 edges
8. `Deploy: GitHub Pages voesafe/safe-links + CNAME links.voesafe.com.br (Hostinger)` - 4 edges
9. `Propagação de UTMs para links voesafe (atribuição GA4)` - 4 edges
10. `CTA campanha teorico_zero — verde sólido, WhatsApp +55 19 99600-7430` - 4 edges

## Surprising Connections (you probably didn't know these)
- `GitHub Pages publish steps` --semantically_similar_to--> `Deploy: GitHub Pages voesafe/safe-links + CNAME links.voesafe.com.br (Hostinger)`  [INFERRED] [semantically similar]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/README.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md
- `Custom domain links.voesafe.com.br + DNS CNAME` --semantically_similar_to--> `Deploy: GitHub Pages voesafe/safe-links + CNAME links.voesafe.com.br (Hostinger)`  [INFERRED] [semantically similar]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/README.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md
- `Decisões de UX — auditoria jul/2026` --rationale_for--> `Badge de avião (decolagem, decorativo aria-hidden) — substitui selo verificado falso`  [EXTRACTED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `Decisão visual: tema claro SAFE, mobile-first 480px` --rationale_for--> `index.html — página link-in-bio SAFE`  [INFERRED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html
- `Deploy: GitHub Pages voesafe/safe-links + CNAME links.voesafe.com.br (Hostinger)` --conceptually_related_to--> `index.html — página link-in-bio SAFE`  [INFERRED]
  /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/CLAUDE.md → /Users/macbookpro/Documents/01. Código VSCODE SAFE/safe-links/index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Decisões da auditoria de UX jul/2026 aplicadas na página** — claude_ux_decisions, index_teorico_zero, index_profile, index_plane_badge, index_js_gated_reveal, index_footer [EXTRACTED 1.00]
- **CTAs de conversão via WhatsApp (2 números ativos)** — claude_whatsapp_contacts, index_teorico_zero, index_whatsapp_comercial [EXTRACTED 1.00]
- **Links voesafe que recebem UTMs propagados (atribuição GA4)** — claude_utm_propagation, index_site_topo, index_site_cursos, index_site_rodape [INFERRED 0.85]
- **GitHub Pages deploy + custom domain** — claude_deploy, readme_deploy, readme_domain [INFERRED 0.85]

## Communities (7 total, 0 thin omitted)

### Community 0 - "CLAUDE.md — SAFE Links (regras do projeto)"
Cohesion: 0.20
Nodes (14): CLAUDE.md — SAFE Links (regras do projeto), Uso obrigatório do Graphify (workflow), Decisão visual: tema claro SAFE, mobile-first 480px, Pendências conhecidas (Forms públicos, analytics, contadores dormentes), Regras de execução e segurança, index.html — página link-in-bio SAFE, Placeholders GTM/GA4 e Meta Pixel no <head> (não instalados), Botão banco_talentos → Google Forms /viewform (vagas de instrutor) (+6 more)

### Community 1 - "Propagação de UTMs para links voesafe (atrib"
Cohesion: 0.28
Nodes (9): Propagação de UTMs para links voesafe (atribuição GA4), hero-p-mentor.jpg — capa Tecnam P-Mentor PS-SFP (1600x1066, fetchpriority high), logo-safe.png — avatar/marca SAFE, Meta Open Graph + twitter:card (preview WhatsApp/redes, og:image 1600x1066), Badge de avião (decolagem, decorativo aria-hidden) — substitui selo verificado falso, Header de perfil compacto (capa 160px, avatar, nome, @voesafe, bio 1 linha), Botão site_cursos → voesafe.com.br (Conheça nossos cursos), Social site_rodape → voesafe.com.br (+1 more)

### Community 2 - "app.js"
Cohesion: 0.25
Nodes (6): counterObserver, params, revealObserver, source, utms, year

### Community 3 - "Tecnam P-Mentor training aircraft in flight"
Cohesion: 0.32
Nodes (8): Tecnam P-Mentor training aircraft in flight, Aspirational aviation branding mood, Aircraft over hills and reservoir at golden hour, Hero cover behind link-in-bio profile, SAFE livery/branding on tail (blue S logo), Hero cover photo (hero-p-mentor.jpg), Brazilian registration PS-SFP, SAFE Escola de Aviação (flight school brand)

### Community 4 - "UTM katoosh personaliza o botão teorico_zero"
Cohesion: 0.38
Nodes (7): UTM katoosh personaliza o botão teorico_zero, Decisões de UX — auditoria jul/2026, Contatos de WhatsApp (campanha 19 99600-7430 / comercial 12 99706-9562), Rodapé — cidades (Campinas • São José dos Campos) + copyright, Reveal gated por html.js — progressive enhancement (página visível sem JS), CTA campanha teorico_zero — verde sólido, WhatsApp +55 19 99600-7430, Botão whatsapp_comercial — card branco, WhatsApp +55 12 99706-9562

### Community 5 - "Link-in-Bio Profile Avatar"
Cohesion: 0.40
Nodes (6): Link-in-Bio Profile Avatar, SAFE Escola de Aviacao Brand Identity, SAFE Logo Brandmark, SAFE Escola de Aviacao (Flight School), SAFE Color Palette (Navy, Blue, Teal), Stylized S Wave Symbol

### Community 6 - "Deploy: GitHub Pages voesafe/safe-links + CN"
Cohesion: 0.50
Nodes (5): Deploy: GitHub Pages voesafe/safe-links + CNAME links.voesafe.com.br (Hostinger), README.md — project overview, GitHub Pages publish steps, Custom domain links.voesafe.com.br + DNS CNAME, safe_link_click tracking event (link_name, link_url)

## Knowledge Gaps
- **16 isolated node(s):** `SAFE Color Palette (Navy, Blue, Teal)`, `Link-in-Bio Profile Avatar`, `safe_link_click tracking event (link_name, link_url)`, `Brazilian registration PS-SFP`, `year` (+11 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `index.html — página link-in-bio SAFE` connect `CLAUDE.md — SAFE Links (regras do projeto)` to `Propagação de UTMs para links voesafe (atrib`, `UTM katoosh personaliza o botão teorico_zero`, `Deploy: GitHub Pages voesafe/safe-links + CN`?**
  _High betweenness centrality (0.247) - this node is a cross-community bridge._
- **Why does `Deploy: GitHub Pages voesafe/safe-links + CNAME links.voesafe.com.br (Hostinger)` connect `Deploy: GitHub Pages voesafe/safe-links + CN` to `CLAUDE.md — SAFE Links (regras do projeto)`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Why does `CLAUDE.md — SAFE Links (regras do projeto)` connect `CLAUDE.md — SAFE Links (regras do projeto)` to `UTM katoosh personaliza o botão teorico_zero`, `Deploy: GitHub Pages voesafe/safe-links + CN`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `index.html — página link-in-bio SAFE` (e.g. with `Deploy: GitHub Pages voesafe/safe-links + CNAME links.voesafe.com.br (Hostinger)` and `Decisão visual: tema claro SAFE, mobile-first 480px`) actually correct?**
  _`index.html — página link-in-bio SAFE` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `SAFE Logo Brandmark` (e.g. with `Link-in-Bio Profile Avatar` and `SAFE Escola de Aviacao Brand Identity`) actually correct?**
  _`SAFE Logo Brandmark` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `SAFE Color Palette (Navy, Blue, Teal)`, `Link-in-Bio Profile Avatar`, `safe_link_click tracking event (link_name, link_url)` to the rest of the system?**
  _16 weakly-connected nodes found - possible documentation gaps or missing edges._