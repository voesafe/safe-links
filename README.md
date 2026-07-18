# SAFE Links

Landing page oficial de links da SAFE Escola de Aviação.

## Arquivos

- `index.html`: estrutura da página
- `styles.css`: identidade visual e responsividade
- `app.js`: animações, contadores, rastreamento e personalização por UTM
- `assets/logo-safe.png`: logo
- `assets/hero-mc01.jpg`: imagem principal

## Testar no computador

Abra o arquivo `index.html` no navegador.

Para evitar limitações locais do navegador, também pode usar a extensão **Live Server** no VS Code.

## Publicar no GitHub Pages

1. Crie um repositório chamado `safe-links`.
2. Envie todos os arquivos desta pasta.
3. No GitHub, acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Salve e aguarde a publicação.

## Links

Todos os botões já apontam para destinos oficiais (não há mais `href="#"`):

- WhatsApp campanha (Teórico Custo ZERO): `+55 19 99600-7430`
- WhatsApp comercial (quero ser piloto) + botão flutuante: `+55 12 99706-9562`
- Cursos: `voesafe.com.br`
- YouTube: `youtube.com/@voesafe`
- Banco de Talentos e SAFETEC: Google Forms
- LinkedIn: `br.linkedin.com/company/voesafe`

> Verifique se os Google Forms estão publicados e aceitando respostas públicas.

## Domínio recomendado

`links.voesafe.com`

Depois de publicar no GitHub Pages, crie um registro CNAME no DNS apontando para o endereço fornecido pelo GitHub.

## Rastreamento

O código já dispara o evento:

`safe_link_click`

Campos:

- `link_name`
- `link_url`

Basta instalar o Google Tag Manager e configurar uma tag de evento do GA4.

## Personalização por UTM

Já existe uma regra de exemplo:

`?utm_source=katoosh`

Ela altera o botão principal e a mensagem do WhatsApp.
