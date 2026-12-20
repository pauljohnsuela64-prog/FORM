// Original elevations. Both states use the same viewBox and datum.
function Elevation({slug,after}:{slug:string,after:boolean}){
  switch(slug){
    case 'house-of-light':
      return <>
        <path fill="#eee6d7" d="M86 327V95H714V327Z"/>
        <path fill="#43504c" d="M121 327V129H679V327Z"/>
        <path fill="#839089" d="M121 284L375 129H504L191 327H121ZM356 327L666 129H679V167L423 327Z"/>
        <path d="M212 129V327M306 129V327M400 129V327M494 129V327M588 129V327" stroke="#262c29" strokeWidth="6"/>
        {after&&<>
          <path fill="#242821" opacity=".48" d="M86 116H714V211L86 150Z"/>
          <path fill="#43372d" d="M44 99H756V120H44Z"/>
          <path fill="#936e4b" d="M44 115H756V120H44Z"/>
          <path fill="#32372c" d="M79 119H87V327H79ZM713 119H721V327H713Z"/>
          {[141,174,205,252,284,332,368,550,594,632,680].map((x,i)=>
            <g key={x} transform={'translate('+x+' 300)'}>
              <ellipse cy={-18-i%3*9} rx="18" ry={27+i%3*7} fill={i%2?'#657058':'#90946a'} transform="rotate(-20)"/>
              <ellipse cy="-15" rx="13" ry="30" fill="#515f44" transform="rotate(32)"/>
            </g>)}
          <path fill="#aa9174" d="M95 292H392V327H95ZM507 292H704V327H507Z"/>
        </>}
      </>
    case 'morning-room':
      return <>
        <path fill="#c0a286" d="M0 330H800V400H0Z"/>
        <path fill="#fcf5df" d="M185 56H615V330H185Z"/>
        <path stroke="#826d55" strokeWidth="6" d="M185 173H615M400 56V330"/>
        <path fill="#fff3d4" opacity={after ? .32 : .9} d="M185 330H615L480 400H50Z"/>
        {after&&<>
          {[138,496].map(x=><g key={x}>
            <rect x={x} y="32" width="166" height="300" fill="#ebe1ce" opacity=".9"/>
            {Array.from({length:9},(_,i)=><path key={i} fill="#b9a78d" opacity=".45" d={`M${x+8+i*18} 32l9 300h-12Z`}/>)}
          </g>)}
          <path fill="#775439" d="M222 272H580V288H222ZM235 288H249V330H235ZM549 288H563V330H549Z"/>
          <rect x="227" y="249" rx="11" width="348" height="23" fill="#ae8562"/>
        </>}
      </>
    case 'timber-fold':
      return <>
        <path fill="#b9b5ad" d="M0 325H800V400H0Z"/>
        <path fill={after?'#976344':'#d4c7b2'} d="M65 15H735V325H65Z"/>
        <path fill={after?'#54321f':'#b9ab95'} d="M65 15H735L663 86H137Z"/>
        {after&&<>
          {Array.from({length:25},(_,i)=><path key={i} stroke="#522f20" opacity=".6" d={`M${76+i*27} 15L${145+i*21} 86V325`}/>)}
          <path stroke="#fff2ca" strokeWidth="6" d="M138 85H662"/>
        </>}
        <rect x="204" y="247" width="392" height="78" fill="#4b443a"/>
        <rect x="190" y="241" width="420" height="22" rx="8" fill="#8b8067"/>
      </>
    case 'shadow-court':
      return <>
        <path fill="#c4bbaa" d="M78 50H722V330H78Z"/>
        <path stroke="#948b7f" d="M78 145H722M78 240H722M207 50V330M335 50V330M463 50V330M591 50V330"/>
        {after&&<>
          <path fill="#595854" d="M260 99H548V330H260Z"/>
          <path fill="#a09989" d="M260 99L490 159V330H260Z"/>
          <path fill="#383b3b" d="M260 99L548 253V99Z"/>
          <path fill="#788d91" d="M503 158H531V330H503Z"/>
          <path fill="#686057" opacity=".35" d="M260 330H548L702 400H450Z"/>
        </>}
      </>
    case 'grove-house':
      return <>
        <path fill="#876045" d="M190 330V175L400 26L610 175V330Z"/>
        <path fill="none" stroke="#493729" strokeWidth="12" d="M164 188L400 19L636 188"/>
        {after?<>
          <path fill="#394943" d="M219 282V184L400 57L581 184V282Z"/>
          <path stroke="#af9271" strokeWidth="8" d="M400 57V282M219 185H581M310 185V282M490 185V282"/>
          {[0,1,2,3].map(i=><rect key={i} x={176-12*i} y={282+12*i} width={448+24*i} height="11" fill="#b5885b"/>)}
        </>:<rect x="354" y="182" width="92" height="148" fill="#593b29"/>}
      </>
    case 'arc-pavilion':
      return <>
        <path fill="#84796b" d="M125 330V246A275 216 0 0 1 675 246V330Z"/>
        {(after?[0,1,2,3,4,5]:[0]).map(i=>
          <path key={i} transform={`translate(400 330) scale(${1-i*.12}) translate(-400 -330)`}
            d="M132 330V246A268 207 0 0 1 668 246V330" stroke="#eee6d7" strokeWidth="25" fill="none"/>)}
      </>
  }
}

export function Drawing({slug,after}:{slug:string,after:boolean}){
  return <svg viewBox="0 0 800 400" aria-hidden="true">
    <rect width="800" height="400" fill="#e1d9ca"/>
    <path fill="#c7c6b6" d="M0 255L97 194L214 252L513 177L678 245L800 178V331H0Z"/>
    <path fill="#bcb09e" d="M0 330H800V400H0Z"/>
    <Elevation slug={slug} after={after}/>
    <path stroke="#59564c" d="M0 330H800"/>
  </svg>
}
