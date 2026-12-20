export interface Story {
  question: string
  response: string
  material: string
  crop: string
  focus: string
  reference?: { key: string, caption: string }
}

export const stories: Record<string, Story> = {
  'house-of-light': {
    question: 'How can a garden belong to the street and still feel private?',
    response: 'We imagine the walk home beginning a few steps before the front door. A strip of planting catches the last light of the day. Behind it, the canopy draws the eye sideways, away from the rooms beyond.',
    material: 'A thin steel edge keeps the roof line sharp. Recessed glass would catch the leaves in reflection, adding a second layer of planting at dusk.',
    crop: 'The planted edge beneath the canopy',
    focus: '33% 75%',
    reference: {key:'interior',caption:'A separate study of how sheer fabric can soften a glazed boundary.'}
  },
  'morning-room': {
    question: 'Where does the morning sun reach the floor?',
    response: 'The proposal starts with a seat turned towards the window. A clear strip of floor between the chair and the curtains gives the sun a path across the room. The changing patch of light becomes a quiet measure of time.',
    material: 'Loose linen would diffuse the glare at eye level. An oak floor picks up a warmer tone where the light reaches below the fabric.',
    crop: 'The curtain hem meets the sunlit floor',
    focus: '50% 85%'
  },
  'timber-fold': {
    question: 'Can one surface make a room feel enclosed?',
    response: 'A single lining wraps over the ceiling and down two walls. The proposed entrance sits at the open corner, so the grain leads the eye into the fold before the full room comes into view.',
    material: 'A fine strip of light separates the timber boards overhead. Below, a cool concrete plane gives the vertical grain a clear stopping point.',
    crop: 'A luminous seam between timber boards',
    focus: '52% 18%',
    reference: {key:'grove',caption:'A timber gable offers a second way to carry a lining from wall to roof.'}
  },
  'shadow-court': {
    question: 'What would mark the hours in a court without a clock?',
    response: 'A wall folds inward to form a deep recess. In this proposal, visitors enter on the shaded side and cross a narrow line of sun. As the sun moves, the line would pass from the wall to the paving.',
    material: 'Panel joints give the shadows a fixed scale. A narrow pane of glass at the return would offer a glimpse of sky from the deepest part of the court.',
    crop: 'A triangular shadow at the recessed opening',
    focus: '50% 36%',
    reference: {key:'arc',caption:'Curved ribs offer a softer rhythm of light and shade.'}
  },
  'grove-house': {
    question: 'How little ground does a retreat need?',
    response: 'A compact house sits between the trunks. A short stair lifts the imagined living space above the leaf litter. From the top step, the roof draws a second outline around the branches beyond the glass.',
    material: 'Pine boards would continue through the recess to the door. The glazing sits back from the outer frame, leaving a sheltered place to pause before entering.',
    crop: 'The timber reveal around the glazed gable',
    focus: '50% 43%',
    reference: {key:'detail',caption:'A timber-lined room explores how the exterior warmth might continue inside.'}
  },
  'arc-pavilion': {
    question: 'How can a ceiling give a crowd a sense of direction?',
    response: 'The pavilion follows a gentle bend. Each rib turns slightly from the last, tightening the interval on the inside of the curve. Looking along the passage, the repeated edges would draw a visitor towards the opening.',
    material: 'A slender steel frame would carry a pale plaster finish. The matte surface lets the changing depth of each shadow describe the curve.',
    crop: 'Ribs converge along the inside of the curve',
    focus: '74% 44%'
  }
}
