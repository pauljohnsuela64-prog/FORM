type Entry = {title:string, label:string, text:string, study?:string}
export type PracticePage = {
  cover:string
  disclosure:string
  lead:string
  intro:string
  heading:string
  entries:Entry[]
}

export const practice:Partial<Record<string,PracticePage>> = {
  '/studio/':{
    cover:'arc',disclosure:'Fictional design studio',
    lead:'We begin at the threshold.',
    intro:'FORM explores how a building meets the body. A step into shade, the turn of a handle, a first glimpse of the garden. These small encounters guide the way we draw a house and furnish a room.',
    heading:'How we work',
    entries:[
      {title:'Walk the site',label:'Observation',text:'We trace the approach from the street to the front door. A sketch records where the view opens, where the afternoon sun falls and where a pause feels natural.'},
      {title:'Draw a day',label:'Spatial studies',text:'We place a table, a chair and a bed on the plan. Following a day from breakfast to dusk shows where two paths cross or a room needs more privacy.'},
      {title:'Test the joint',label:'Material studies',text:'We draw a single junction at full size. Where a timber lining meets a window, the depth of the reveal decides how much light reaches the grain.'}
    ]
  },
  '/services/':{
    cover:'court',disclosure:'Fictional services and concept studies',
    lead:'From the site to the smallest joint.',
    intro:'A brief can begin with a whole building or a single room. Each scope below pairs a design question with the drawings or samples used to answer it.',
    heading:'Design scopes',
    entries:[
      {title:'Architecture',label:'Building',study:'house-of-light',text:'How should the entrance meet the garden? We compare site layouts, plans and sections, then develop a concept for the building’s mass, openings and sheltered edges.'},
      {title:'Interior design',label:'Room',study:'morning-room',text:'Where should a chair sit in the morning light? Furniture plans and interior elevations bring circulation, lighting and window treatments into one proposal.'},
      {title:'Materials & joinery',label:'Detail',study:'timber-fold',text:'How does a lining turn a corner? A sample palette, grain study and enlarged junction drawings show how surfaces meet at doors, cabinets and ceilings.'}
    ]
  },
  '/team/':{
    cover:'detail',disclosure:'Fictional studio and team profiles',
    lead:'Three voices around one drawing.',
    intro:'These imagined collaborators share a working table. Follow a window seat from the first section through the furniture plan to the final timber edge.',
    heading:'At the table',
    entries:[
      {title:'Mira Vale',label:'Spatial design',text:'Mira works in section. She draws the garden wall and the eye line of a seated reader together, lowering the sill until the trees come into view.'},
      {title:'Eli Rowan',label:'Interiors',text:'Eli starts with the space around furniture. He shifts the reading lamp and tests the route behind the seat so a passing person leaves the reader undisturbed.'},
      {title:'Noa Linden',label:'Materials',text:'Noa studies edges by touch. She compares a rounded lip with a narrow bevel and follows the grain around the seat where a hand comes to rest.'}
    ]
  }
}
