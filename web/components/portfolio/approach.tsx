import { z } from 'zod'
import { Separator } from '@/components/ui/separator'
import type { Tables } from '@/supabase/types'

const approachSchema = z.array(
  z.object({ name: z.string(), headline: z.string(), description: z.string() })
)

export function Approach({
  approach: data,
}: {
  approach: Tables<'portfolio'>['approach']
}) {
  const principles = approachSchema.parse(data)

  return (
    <section
      aria-labelledby='approach-title'
      className='mx-auto grid w-[calc(100%-48px)] max-w-[1120px] gap-4 py-2 min-[801px]:w-[calc(100%-96px)]'
    >
      <div className='flex items-center gap-5 min-[801px]:gap-[26px]'>
        <h2
          id='approach-title'
          className='shrink-0 text-base font-[650] tracking-[-.035em] min-[801px]:text-lg'
        >
          How I build
        </h2>
        <Separator className='flex-1' />
      </div>
      <div className='grid gap-6 min-[801px]:grid-cols-3 min-[801px]:gap-8'>
        {principles.map(principle => (
          <div key={principle.name}>
            <h3 className='text-sm font-medium text-muted-foreground'>
              {principle.name}
            </h3>
            <p className='mt-2 text-xl font-semibold tracking-tight'>
              {principle.headline}
            </p>
            <p className='mt-2 text-base leading-relaxed text-muted-foreground'>
              {principle.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
