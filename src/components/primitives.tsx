import type { ComponentProps, ReactNode } from 'react'
import type { Plate } from '../content/catalog'

export function Container({children}: {children: ReactNode}) {
  return <div className="container">{children}</div>
}
export function Link(props: ComponentProps<'a'>) {
  // Windows WebKit otherwise skips navigation links during sequential keyboard focus.
  return <a tabIndex={0} {...props}/>
}
export function Button(props: ComponentProps<'button'>) {
  return <button type="button" {...props}/>
}
export function Heading({label, title}: {label: string, title: string}) {
  return <div><span className="label">{label}</span><h1>{title}</h1></div>
}
export function ArchitecturalImage({plate, crop, sizes='92vw'}: {plate: Plate, crop?:string, sizes?:string}) {
  const base = '/assets/' + plate.file
  return <picture><source media="(max-width: 600px)" srcSet={base+"-720.webp"}/><img src={base+'-720.webp'} srcSet={base+'-720.webp 720w, '+base+'-1600.webp 1600w'}
    sizes={sizes} style={crop ? {transformOrigin:crop,objectPosition:crop} : undefined}
    width="1600" height="1133" alt={crop ? '' : plate.alt} loading={crop ? 'lazy' : 'eager'} fetchPriority={crop ? 'auto' : 'high'}/></picture>
}
