# LFERREIRA

![LFERREIRA](./src/app/%5Blocale%5D/opengraph-image.png)

Site oficial do DJ e produtor **LFERREIRA**, em português e inglês.

**[lferreiralive.com.br](https://www.lferreiralive.com.br)**

## Tecnologias

- Next.js 15 (App Router), React 19 e TypeScript
- Tailwind CSS 3 e Radix UI
- next-intl para os dois idiomas
- Framer Motion em algumas animações de interface

## Como rodar

```bash
npm install
npm run dev
```

O cadastro da loja precisa da variável `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` no arquivo `.env.local`.

## Como editar o conteúdo

| O quê | Onde |
|---|---|
| Contato, WhatsApp e redes | `src/content/artist.ts` |
| Faixas e destaque | `src/content/releases.ts` |
| Vídeos | `src/content/videos.ts` |
| Fotos | `src/content/photos.ts` |
| Produtos | `src/content/products.ts` |
| Textos em português e inglês | `messages/` |

## Fotos

Os originais ficam em `media-originals/`. Depois de incluir ou trocar uma foto, rode:

```bash
npm run media
```

O comando gera as versões leves em `public/media/`. Vídeos e posters não são alterados.

---

Desenvolvido por **Andressa Vargas Conrado**.
