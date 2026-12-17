export const sections = ['Architecture','Interiors','Studio','Services','Team','Inquiry']
export function sectionPath(section: string) {
  return '/' + section.toLowerCase() + '/'
}
export function projectPath(slug: string) {
  return '/projects/' + slug + '/'
}
