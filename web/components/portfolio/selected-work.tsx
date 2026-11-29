import Link from 'next/link'
import { z } from 'zod'
import type { Tables } from '@/supabase/types'
import { ProjectPreview } from '@/components/portfolio/project-preview'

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
    <section id='work' aria-labelledby='work-title'>
      {projects.map((project, index) => (
        <ProjectPreview
          key={project.href}
          name={project.name}
          href={project.href}
        >
          <div
            className={`mx-auto grid w-[calc(100%-48px)] max-w-[1120px] gap-3 min-[801px]:w-[calc(100%-96px)] min-[801px]:grid-cols-[21%_1fr] min-[801px]:gap-0`}
          >
            {index === 0 && (
              <h2
                id='work-title'
                className='shrink-0 text-base font-[650] tracking-[-.035em] min-[801px]:pt-2.5 min-[801px]:text-lg'
              >
                Selected work
              </h2>
            )}
            <div className='min-[801px]:col-start-2 min-[801px]:border-l min-[801px]:border-border min-[801px]:pl-12'>
              <article className='min-[801px]:flex min-[801px]:items-center min-[801px]:justify-between min-[801px]:gap-[35px]'>
                <div>
                  <h3 className='text-[2.75rem] leading-[1.05] font-[650] tracking-[-.055em] min-[801px]:text-[clamp(2.25rem,7vw,4.5rem)]'>
                    {project.name}
                  </h3>
                  <p className='mt-2 max-w-[570px] text-base leading-[1.45] text-muted-foreground'>
                    {project.description}
                  </p>
                </div>
                <Link
                  href={project.href}
                  className='mt-4 inline-flex shrink-0 items-center gap-2 text-[1.05rem] whitespace-nowrap text-foreground underline decoration-1 underline-offset-[7px] hover:decoration-2 min-[801px]:mt-0'
                >
                  Open app <span aria-hidden='true'>→</span>
                </Link>
              </article>
            </div>
          </div>
        </ProjectPreview>
      ))}
    </section>
  )
}
