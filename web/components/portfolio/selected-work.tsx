import Link from 'next/link'
import { tonePublicUrl } from '@/lib/tone/routing'
import { z } from 'zod'
import type { Tables } from '@/supabase/types'
import { ProjectPreview } from '@/components/portfolio/project-preview'
import { Button } from '@/components/ui/button'

const projectsSchema = z.array(
  z.object({ name: z.string(), description: z.string(), href: z.string() })
)

export function SelectedWork({
  projects: data,
}: {
  projects: Tables<'portfolio'>['projects']
}) {
  const projects = projectsSchema.parse(data)

  return (
    <section
      id='work'
      aria-labelledby='work-title'
      className='text-shadow-black/60 text-shadow-md'
    >
      {projects.map((project, index) => (
        <ProjectPreview
          key={project.href}
          name={project.name}
          href={tonePublicUrl(project.href)}
        >
          <div
            className={`mx-auto grid w-[calc(100%-48px)] max-w-[1120px] gap-3 text-neutral-50 min-[801px]:w-[calc(100%-96px)] min-[801px]:grid-cols-[21%_1fr] min-[801px]:gap-0`}
          >
            {index === 0 && (
              <h2
                id='work-title'
                className='w-fit self-start rounded-md px-3 py-2 text-base font-[650] tracking-[-.035em] min-[801px]:text-lg'
              >
                Selected work
              </h2>
            )}
            <div className='min-[801px]:col-start-2 min-[801px]:pl-12'>
              <article className='min-[801px]:flex min-[801px]:items-center min-[801px]:justify-between min-[801px]:gap-[35px]'>
                <div className='rounded-lg px-4 py-3'>
                  <h3 className='text-[2.75rem] leading-[1.05] font-[650] tracking-[-.055em] min-[801px]:text-[clamp(2.25rem,7vw,4.5rem)]'>
                    {project.name}
                  </h3>
                  <p className='mt-2 max-w-[570px] text-base leading-[1.45] text-neutral-400'>
                    {project.description}
                  </p>
                </div>
                <Button
                  asChild
                  variant='outline'
                  size='lg'
                  className='mt-4 bg-neutral-200! text-base text-neutral-900 shadow-md text-shadow-none min-[801px]:mt-0'
                >
                  <Link href={tonePublicUrl(project.href)}>Open app</Link>
                </Button>
              </article>
            </div>
          </div>
        </ProjectPreview>
      ))}
    </section>
  )
}
