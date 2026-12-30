# LFERREIRA

![LFERREIRA](./src/app/%5Blocale%5D/opengraph-image.png)

Site oficial do DJ e produtor **LFERREIRA**, em português e inglês.

**[lferreiralive.com.br](https://www.lferreiralive.com.br)**

## Tecnologias

- Next.js 15 (App Router), React 19 e TypeScript
- CSS Modules e Tailwind CSS 3 (base)
- next-intl para os dois idiomas
- View Transitions na troca de página e na ampliação das fotos

## Como rodar

```bash
npm install
npm run dev
```

O cadastro da loja precisa da variável `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` no arquivo `.env.local`.

## Como editar o conteúdo

| O quê | Onde |
|---|---|
| Contato, WhatsApp, redes, selos e palcos | `src/content/artist.ts` |
| Faixas e destaque | `src/content/releases.ts` |
| Vídeos | `src/content/videos.ts` |
| Fotos | `src/content/photos.ts` |
| Fotos do press kit | `src/content/press.ts` |
| Produtos | `src/content/products.ts` |
| Textos em português e inglês | `messages/` |

## Fotos

Os originais ficam em `media-originals/`. Depois de incluir ou trocar uma foto, rode:

```bash
npm run media
```

O comando gera as versões leves em `public/media/` e os arquivos do press kit em `public/media/press/`. Vídeos e posters não são alterados.

---

Desenvolvido por **Andressa Vargas Conrado**.
