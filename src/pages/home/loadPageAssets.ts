async function loadImage(src: string): Promise<void> {
  const image = new Image();
  image.src = src;

  try {
    await image.decode();
  } catch {
    // A missing asset should not trap the page on the loader.
  }
}

export async function loadPageAssets(assetUrls: string[]): Promise<void> {
  await Promise.all([document.fonts.ready, ...assetUrls.map(loadImage)]);
}
