type Zone = [x:number, y:number, name:string, note:string]
interface Plan {
  outline:string
  openings:string
  detail:string
  walls:string
  fittings:string
  zones:Zone[]
  title:string
  before:string
  after:string
}

// Coordinates share the 500 × 320 drawing grid with the HTML anchor overlays.
export const plans: Record<string,Plan> = {
  'house-of-light': {
    outline:'M48 52H325V85H451V256H48Z',
    openings:'M102 256H155M214 52H300M451 116V219',
    detail:'M102 256V203A53 53 0 0 1 155 256M214 50H300M214 54H300M448 116V219M454 116V219M185 149H236A51 51 0 0 1 185 200M325 172H369A44 44 0 0 1 325 216M361 147H414V200H361Z',
    walls:'M185 52V149M185 200V256M325 85V172M325 216V256',
    fittings:'M58 65H83V242H58ZM216 72H301V105H216ZM213 227H300V245H213ZM338 98H437V114H338ZM337 233H439V245H337ZM72 271H430M72 280H430',
    zones:[
      [118,155,'Entry walk','The long planting bed screens the approach from the street.'],
      [255,166,'Garden lounge','A low seat lines up with the planted edge below the glazing.'],
      [388,173,'Covered terrace','The roof extends past the glass to shade the outdoor table.']
    ],
    title:'A deeper garden edge',
    before:'Tall, exposed glazing faces a bare terrace.',
    after:'A projecting canopy shades the glass. A planted sill softens the edge.'
  },
  'morning-room': {
    outline:'M65 45H431V273H65Z',
    openings:'M65 96V146M237 45H416M431 154V244',
    detail:'M65 96H115A50 50 0 0 1 65 146M237 43H416M237 47H416M429 154V244M433 154V244M144 173V217A44 44 0 0 0 188 173M110 124a29 29 0 1 0 58 0a29 29 0 1 0 -58 0',
    walls:'M65 173H144M188 173H215V45M302 273V236M302 172V131H431',
    fittings:'M80 60H199V81H80ZM80 193H96V257H80ZM212 200H270V248H212ZM392 145H415V255H392ZM241 54H413M241 62H413',
    zones:[
      [139,123,'Breakfast nook','A compact table catches the earliest light.'],
      [315,94,'Window seat','The chair sits back from the linen to leave a strip of sunlit floor.'],
      [350,202,'Reading corner','A shallow bookcase gives the chair a quieter backdrop.']
    ],
    title:'Daylight through linen',
    before:'An uncovered opening admits a sharp patch of sun.',
    after:'A pair of sheer curtains diffuses the light beside a new window bench.'
  },
  'timber-fold': {
    outline:'M54 54H445V265H155V212H54Z',
    openings:'M93 212H141M445 95V207',
    detail:'M93 212V164A48 48 0 0 1 141 212M443 95V207M447 95V207M155 134H205A50 50 0 0 1 155 184M224 220V245M268 220V245',
    walls:'M155 54V134M155 184V212M335 54V146M335 202V265',
    fittings:'M64 67H80V199H64ZM180 66H310V85H180ZM195 220H299V245H195ZM405 68H430V248H405ZM357 70V250M365 70V250',
    zones:[
      [114,137,'Low entrance','The entry compresses the view before the room opens up.'],
      [246,150,'Listening room','A broad seat faces a continuous timber lining.'],
      [389,174,'Light recess','A concealed strip picks out the grain at the ceiling return.']
    ],
    title:'Turning the grain',
    before:'A plain wall meets a flat ceiling at a hard corner.',
    after:'A timber lining wraps the wall and soffit around a ribbon of light.'
  },
  'shadow-court': {
    outline:'M56 43H443V277H56Z',
    openings:'M96 277H144M443 113V215',
    detail:'M96 277V229A48 48 0 0 1 144 277M441 113V215M445 113V215M178 68L320 183M178 183L320 68',
    walls:'M157 43V112M157 162V208H238M286 208H344V43',
    fittings:'M70 60H85V260H70ZM178 68H320V183H178ZM365 58H430V80H365ZM365 246H430V260H365ZM187 227H313M187 235H313',
    zones:[
      [115,138,'Shaded passage','A high wall protects the first stretch of the walk.'],
      [251,127,'Sun court','An open rectangle lets the moving shadow cross the paving.'],
      [394,161,'Sky recess','A narrow return offers a framed slice of sky.']
    ],
    title:'Measuring the sun',
    before:'An even wall gives the eye few clues to the hour.',
    after:'A deep reveal casts a diagonal shadow across the concrete panels.'
  },
  'grove-house': {
    outline:'M67 67H436V253H67Z',
    openings:'M67 103V216M436 125V224',
    detail:'M434 125V224M438 125V224M175 132H227A52 52 0 0 1 175 184M321 138H366A45 45 0 0 1 321 183M230 221V241M266 221V241',
    walls:'M175 67V132M175 184V253M321 67V138M321 183V253',
    fittings:'M30 101H67V218H30ZM40 101V218M50 101V218M60 101V218M82 79H154V96H82ZM200 221H297V241H200ZM340 80H421V113H340ZM340 225H421V240H340Z',
    zones:[
      [121,155,'Raised porch','Three shallow treads lead up between the trees.'],
      [247,160,'Living bay','The room opens towards the glazed gable.'],
      [374,166,'Sleeping alcove','A timber partition shelters the end of the narrow plan.']
    ],
    title:'Lifting the threshold',
    before:'A closed gable sits directly against the ground.',
    after:'A glazed gable opens to the trees above a stepped timber deck.'
  },
  'arc-pavilion': {
    outline:'M30 199Q250 -87 470 199L396 267Q250 80 104 267Z',
    openings:'M36 205L98 262M464 205L402 262',
    detail:'M77 153L138 217M395 121L346 181M188 109L180 84M314 105L323 80',
    walls:'M137 99L181 159M363 99L319 159',
    fittings:'M50 205Q250 -55 450 205M60 214Q250 -34 440 214M89 235Q250 25 411 235M205 80L217 129M249 73V124M293 80L281 129',
    zones:[
      [109,182,'Arrival bay','The first ribs draw attention towards the bend.'],
      [250,110,'Central arc','The shorter inner edge compresses the rhythm of the ribs.'],
      [390,182,'Open end','A widening view marks the end of the passage.']
    ],
    title:'A rhythm of ribs',
    before:'A single arch frames a flat opening.',
    after:'Recessed ribs repeat the arch, giving depth to the passage.'
  }
}
