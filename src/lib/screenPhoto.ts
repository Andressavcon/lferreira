import media from "@/content/media.json";

type Name = "travessia" | "contratar";

/** Só no servidor: o JSON de mídia não deve ir para o navegador. */
export const screenPhotoBlur = (name: Name) => ({
	landscape: media[`/media/home/${name}-deitada`].blurDataURL,
	portrait: media[`/media/home/${name}-em-pe`].blurDataURL,
});
