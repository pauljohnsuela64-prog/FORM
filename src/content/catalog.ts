export interface Plate {
  file: string
  alt: string
  credit: string
}
export interface Project {
  slug: string
  title: string
  disciplines: ('Architecture' | 'Interiors')[]
  cover: string
  fictional: boolean
}
export const plates = new Map<string, Plate>([
  ['facade', {file: '0', alt: 'Illuminated garden behind a dark gate at dusk', credit: 'nad Assa'}]
])
export const projects: Project[] = [{
  title: 'House of Light', slug: 'house-of-light', disciplines: ['Architecture', 'Interiors'],
  cover: 'facade', fictional: true
}]
export function validate(items: Project[]) {
  const seen = new Set<string>()
  for (const item of items) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.slug) || seen.has(item.slug))
      throw new Error('Invalid or duplicate slug ' + item.slug)
    seen.add(item.slug)
    if (!plates.has(item.cover)) throw new Error('Unknown plate ' + item.cover)
  }
}
