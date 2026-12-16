/** Baixa as imagens antes de mostrar as cartas, para nenhuma virar em branco. Falha de imagem não trava o jogo. */
export function preloadImages(urls: readonly string[]): Promise<void> {
  return Promise.all(
    urls.map(
      (url) =>
        new Promise<void>((resolve) => {
          const image = new Image()
          image.onload = () => resolve()
          image.onerror = () => resolve()
          image.src = url
        }),
    ),
  ).then(() => undefined)
}
