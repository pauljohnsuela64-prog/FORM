export interface Plate {
  file: string
  alt: string
  credit: string
  collectionAsset?: boolean
}
export interface Project {
  number: string
  slug: string
  title: string
  disciplines: ('Architecture' | 'Interiors')[]
  category: 'Houses' | 'Pavilions' | 'Rooms'
  summary: string
  concept: string
  materials: string[]
  cover: string
  fictional: boolean
}
export const plates = new Map<string, Plate>([
  ['facade', {file: '0', alt: 'Illuminated garden behind a dark gate at dusk', credit: 'nad Assa'}],
  ['interior',{file:'4',alt:'Daylight through full-height curtains beside a pale sofa',credit:'EZcurtain Life'}],
  ['detail',{file:'3',alt:'Narrow dark openings in a timber-lined room',credit:'Ryunosuke Kikuno'}],
  ['court',{file:'a1',alt:'A wedge of sky above a deeply recessed concrete wall',credit:'Julia Taubitz',collectionAsset:true}],
  ['grove',{file:'a2',alt:'A glazed timber gable among trees and fallen leaves',credit:'Thierry Lemaitre',collectionAsset:true}],
  ['arc',{file:'a5',alt:'Curved white ribs meeting in a high arch',credit:'Flipboard',collectionAsset:true}]
])
export const projects: Project[] = [{
  number:'01', title:'House of Light', slug:'house-of-light', disciplines:['Architecture','Interiors'],
  cover:'facade', fictional:true, category:'Houses', concept:'A sheltered edge',
  summary:'A low canopy draws the garden into the entrance.', materials:['Steel','Glass']
}, {
  number:'02', title:'Morning Room', slug:'morning-room', disciplines:['Interiors'],
  cover:'interior', fictional:true, category:'Rooms', concept:'Filtered daylight',
  summary:'A sheer screen softens the morning sun.', materials:['Linen','Oak']
}, {
  number:'03', title:'Timber Fold', slug:'timber-fold', disciplines:['Interiors'],
  cover:'detail', fictional:true, category:'Rooms', concept:'Continuous grain',
  summary:'A timber lining turns from wall to ceiling.', materials:['Timber','Concrete']
}, {
  number:'04', title:'Shadow Court', slug:'shadow-court', disciplines:['Architecture'],
  cover:'court', fictional:true, category:'Pavilions', concept:'A clock in shadow',
  summary:'Deep cuts in a concrete court mark the passage of the sun.', materials:['Concrete','Glass']
}, {
  number:'05', title:'Grove House', slug:'grove-house', disciplines:['Architecture'],
  cover:'grove', fictional:true, category:'Houses', concept:'Living among trunks',
  summary:'A narrow gable frames the forest from a raised timber floor.', materials:['Pine','Glass']
}, {
  number:'06', title:'Arc Pavilion', slug:'arc-pavilion', disciplines:['Architecture'],
  cover:'arc', fictional:true, category:'Pavilions', concept:'Repetition and light',
  summary:'A sequence of curved ribs turns daylight into alternating bands.', materials:['Steel','Plaster']
}]

export const featured = projects.filter(p=>['01','02','03'].includes(p.number))
export const architecture = projects.filter(p=>p.disciplines.includes('Architecture'))
export const categories = [...new Set(architecture.map(p=>p.category))]

export function validate(items: Project[]) {
  const seen = new Set<string>()
  const numbers = new Set<string>()
  for (const item of items) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.slug) || seen.has(item.slug))
      throw new Error('Invalid or duplicate slug ' + item.slug)
    seen.add(item.slug)
    if (!/^\d{2}$/.test(item.number) || numbers.has(item.number))
      throw new Error('Invalid or duplicate number ' + item.number)
    numbers.add(item.number)
    if (!plates.has(item.cover)) throw new Error('Unknown plate ' + item.cover)
  }
}
