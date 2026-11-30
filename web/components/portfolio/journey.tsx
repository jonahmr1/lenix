import { Suspense } from 'react'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Timeline } from '@/components/reui/timeline'
import { JourneyMilestone } from '@/components/portfolio/journey-milestone'
import { get } from '@/lib/data'

async function Journey() {
  const milestones = [
    {
      id: 0,
      date: '2023',
      title: 'Started coding',
      status: 'success' as const,
      description: '',
      tech: [],
      achievements: [],
      sources: [],
    },
    ...(await (await get()).journey()),
  ]

  return (
    <Timeline value={-1}>
      {milestones.map((milestone, index) => (
        <JourneyMilestone
          key={milestone.id}
          milestone={milestone}
          step={index}
        />
      ))}
    </Timeline>
  )
}

export function JourneySection() {
  return (
    <section
      id='journey'
      aria-labelledby='journey-title'
      className={`mx-auto grid w-[calc(100%-48px)] max-w-[1120px] items-start gap-6 border-b border-border py-[26px] min-[801px]:w-[calc(100%-96px)] min-[801px]:grid-cols-[21%_1fr] min-[801px]:gap-12 min-[801px]:py-8`}
    >
      <div className='flex items-center gap-5 min-[801px]:gap-[26px]'>
        <h2
          id='journey-title'
          className='shrink-0 text-base font-[650] tracking-[-.035em] min-[801px]:text-lg'
        >
          Journey
        </h2>
        <Separator className='flex-1' />
      </div>
      <Suspense fallback={<Skeleton className='h-48 w-full' />}>
        <Journey />
      </Suspense>
    </section>
  )
}
