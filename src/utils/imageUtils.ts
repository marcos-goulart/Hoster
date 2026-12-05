export function optimizeImageUrl(url: string, width = 600, quality = 75): string {
  if (!url) return url

  if (url.includes('images.unsplash.com')) {
    try {
      const parsed = new URL(url)
      parsed.searchParams.set('auto', 'format')
      parsed.searchParams.set('fit', 'crop')
      parsed.searchParams.set('w', String(width))
      parsed.searchParams.set('q', String(quality))
      return parsed.toString()
    } catch {
      return url
    }
  }

  return url
}
