import { projects } from './catalog'

interface Room {
  name: string
  narrative: string
  notes: Record<string, string>
  related: string
}

export const interiors = projects.filter(project=>project.disciplines.includes('Interiors'))
export const rooms: Record<string, Room> = {
  'house-of-light': {
    name:'The garden lounge',
    narrative:'Imagine arriving at dusk. A low chair faces the planting along the garden wall. From that height, a thin window frame disappears into the dark line of the canopy.',
    notes:{
      Steel:'A slender, dark frame would repeat the rhythm of the gate. A matte finish keeps bright reflections out of the seated sightline.',
      Glass:'Set the glass behind the eaves. The shaded edge would keep the garden visible for longer as the lamps come on inside.'
    },
    related:'morning-room'
  },
  'morning-room': {
    name:'The window seat',
    narrative:'Pull the chair a little way back from the curtain. A ribbon of bare floor opens between the two, wide enough for a bar of sunlight to travel across it during breakfast.',
    notes:{
      Linen:'Leave a little fullness in the weave. Even with the curtains drawn, each fold would cast a fine shadow on the next.',
      Oak:'Run the boards towards the window. A pale oil finish would pick up the changing warmth of the sunlight along the grain.'
    },
    related:'timber-fold'
  },
  'timber-fold': {
    name:'The listening room',
    narrative:'Enter through the low corner and follow the grain overhead. A narrow light marks the turn from wall to ceiling. The opposite wall stays quiet, leaving a place for the eye to rest.',
    notes:{
      Timber:'Align the joints across the turn so that the eye can follow one board from the floor to the ceiling.',
      Concrete:'A finely honed floor would catch a soft reflection from above. A thin shadow gap lets the timber stop just short of the concrete.'
    },
    related:'house-of-light'
  }
}

export function validateRooms(){
  for(const project of interiors){
    const room=rooms[project.slug]
    if(!room || project.materials.some(material=>!room.notes[material]))
      throw new Error('Incomplete room study for '+project.slug)
    if(room.related===project.slug || !interiors.some(other=>other.slug===room.related))
      throw new Error('Invalid related study for '+project.slug)
  }
}
