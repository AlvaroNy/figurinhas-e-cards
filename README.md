# Figurinhas e Cards — Landing Page

Landing page institucional/comercial da comunidade **Figurinhas e Cards**, focada em
converter visitantes em membros do grupo oficial de leilões no WhatsApp.

> **Posicionamento:** *"Leilões para quem coleciona de verdade."*

Site estático (HTML + CSS + JavaScript puro), **sem build, sem backend, sem banco de
dados** — pronto para publicar no GitHub Pages.

---

## 📁 Estrutura de arquivos

```
Leilao/
├── index.html              # Página completa (todas as seções)
├── css/
│   └── styles.css          # Identidade visual + responsividade + animações
├── js/
│   ├── config.js           # ⭐ CONFIGURAÇÃO CENTRALIZADA (edite aqui)
│   └── main.js             # Interações, reveal, tracking, links
├── assets/
│   ├── favicon.svg         # Ícone do site
│   ├── og-image.svg        # Fonte da imagem de compartilhamento
│   └── og-image.png        # ⚠️ PLACEHOLDER — exportar a partir do .svg (1200×630)
└── README.md
```

---

## ⚡ Comece por aqui (o que editar)

Praticamente tudo o que muda no dia a dia está em **um único arquivo**:
[`js/config.js`](js/config.js).

```js
const CONFIG = {
  brandName:     "Figurinhas e Cards",
  tagline:       "Leilões para quem coleciona de verdade.",
  whatsappLink:  "COLE_AQUI_O_LINK_DO_WHATSAPP",   // ← troque aqui
  instagramLink: "https://www.instagram.com/figurinhas__cards",
  auctionTime:   "20h",
  auctionNote:   "Leilões frequentes • 20h • Comunidade de colecionadores"
};
```

### 1. Como alterar o link do WhatsApp
1. Abra [`js/config.js`](js/config.js).
2. Substitua `COLE_AQUI_O_LINK_DO_WHATSAPP` pelo link real do grupo, por exemplo:
   ```js
   whatsappLink: "https://chat.whatsapp.com/SEU_CODIGO_DO_GRUPO",
   ```
3. Salve. Todos os botões da página passam a apontar para o grupo automaticamente.

> Enquanto o link estiver como placeholder, os botões exibem um aviso discreto em vez
> de abrir um link quebrado.

### 2. Como alterar o Instagram
No mesmo `config.js`, edite `instagramLink`. Se deixar em branco, o link no rodapé fica inativo.

### 3. Como trocar textos
- **Títulos, parágrafos e seções:** edite diretamente [`index.html`](index.html) (o texto está em português, fácil de localizar).
- **Horário / frase dos leilões:** altere `auctionTime` e `auctionNote` em `config.js`.
- **Nome da marca:** aparece como texto no HTML; se mudar, ajuste também `brandName` no config.

### 4. Imagem de compartilhamento (Open Graph)
`assets/og-image.png` é um **placeholder**. Para gerar a versão final:
- Abra `assets/og-image.svg` em um editor (Figma, Illustrator, Inkscape ou navegador) e
  exporte como **PNG 1200×630**, salvando como `assets/og-image.png`; **ou**
- Use um conversor online de SVG→PNG.

As meta tags de Open Graph e Twitter Card já estão configuradas no `index.html`.

---

## 💻 Como executar localmente

Não precisa de build. Basta abrir o `index.html` no navegador. Para um preview mais
próximo do real (rotas e caminhos relativos), use um servidor local:

```bash
# Opção 1 — Python (já incluso na maioria dos sistemas)
python -m http.server 8080
# depois abra http://localhost:8080
```

```bash
# Opção 2 — Node (npx)
npx serve .
```

---

## 🚀 Como publicar no GitHub Pages

1. **Crie um repositório** no GitHub (ex.: `figurinhas-e-cards`).
2. **Envie os arquivos** (a partir da pasta `Leilao/`):
   ```bash
   git init
   git add .
   git commit -m "Landing page Figurinhas e Cards"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/figurinhas-e-cards.git
   git push -u origin main
   ```
3. No GitHub, vá em **Settings → Pages**.
4. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
5. Selecione a branch **`main`** e a pasta **`/ (root)`**. Salve.
6. Aguarde ~1 min. A página ficará disponível em:
   `https://SEU-USUARIO.github.io/figurinhas-e-cards/`
7. **Atualize os links canônicos:** em `index.html`, troque `SEU-USUARIO` nas tags
   `<link rel="canonical">` e `og:url` pela URL real.

> Como todos os caminhos são relativos (`css/…`, `js/…`, `assets/…`), o site funciona
> tanto na raiz quanto em subpasta de projeto do GitHub Pages.

---

## 📊 Analytics (preparado para o futuro)

O arquivo `js/main.js` já expõe uma função `trackEvent()` e dispara eventos de clique
no WhatsApp (`click_whatsapp`) e no Instagram (`click_instagram`). Para ativar:

- **Google Analytics:** adicione o snippet `gtag` no `<head>` e descomente a linha
  correspondente dentro de `trackEvent()`.
- **Meta Pixel:** adicione o snippet `fbq` e descomente a linha correspondente.

Nenhum serviço de rastreamento é carregado por padrão.

---

## ✅ O que já está pronto

- Estrutura completa: Hero, Como funciona, Por que participar, Categorias, Leilões 20h,
  Confiança, CTA final e Rodapé.
- Identidade premium (preto/grafite + dourado), glassmorphism moderado, microanimações.
- Responsivo (desktop, tablet, celular) com CTA flutuante no mobile.
- Acessibilidade: HTML semântico, skip link, foco visível, `alt`/`aria`, contraste.
- `prefers-reduced-motion` respeitado.
- SEO: title, meta description, Open Graph e Twitter Card.
- CTA repetida em pontos estratégicos apontando para o grupo.

## ⚠️ Placeholders a preencher

| Item | Onde | Ação |
|------|------|------|
| Link do WhatsApp | `js/config.js` → `whatsappLink` | Colar o link real do grupo |
| Imagem OG (`.png`) | `assets/og-image.png` | Exportar do `og-image.svg` (1200×630) |
| URL do site | `index.html` → `canonical` / `og:url` | Trocar `SEU-USUARIO` pela URL do Pages |
| Instagram | `js/config.js` → `instagramLink` | Confirmar/ajustar o perfil |

---

### Observações de conteúdo
Seguindo boas práticas, a página **não** inclui depoimentos, estatísticas, número de
clientes, tempo de mercado ou promessas exageradas. Toda comunicação usa "leilões
frequentes" (não afirma que há leilão todos os dias). Nenhuma marca protegida
(Pokémon, Panini, FIFA etc.) é usada como se fosse oficial — os nomes aparecem apenas
como categorias de colecionáveis.
