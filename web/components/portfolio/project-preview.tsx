import type { ReactNode } from 'react'

export function ProjectPreview({
  name,
  href,
  children,
}: {
  name: string
  href: string
  children: ReactNode
}) {
  return (
    <div className='group/preview relative isolate [clip-path:inset(0)]'>
      <iframe
        src={href}
        title={`${name} website preview`}
        loading='lazy'
        tabIndex={-1}
        aria-hidden='true'
        inert
        className='pointer-events-none fixed inset-x-0 top-0 -z-10 h-svh w-full border-0 blur-[2px] transition-[filter] duration-300 group-hover/preview:blur-sm motion-reduce:absolute motion-reduce:transition-none'
      />
      <div className='relative bg-brand/10 py-6 min-[801px]:py-[30px]'>
        {children}
      </div>
    </div>
  )
}
