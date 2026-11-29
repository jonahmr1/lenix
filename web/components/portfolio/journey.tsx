import { Suspense } from 'react'
import dayjs from 'dayjs'
import { cn } from 'cn'
import {
  CheckIcon,
  CircleNotchIcon,
  ClockIcon,
  PauseIcon,
  ProhibitIcon,
  XIcon,
} from '@phosphor-icons/react/dist/ssr'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Timeline,
  TimelineItem,
  TimelineHeader,
  TimelineDate,
  TimelineTitle,
  TimelineIndicator,
  TimelineSeparator,
  TimelineContent,
} from '@/components/reui/timeline'
import { cache } from '@/lib/cache'

const journeyStatus = {
  success: {
    label: 'Completed',
    icon: CheckIcon,
    className: 'bg-primary text-primary-foreground',
  },
  pending: {
    label: 'In progress',
    icon: CircleNotchIcon,
    className: 'bg-amber-400 text-amber-950',
  },
  planned: {
    label: 'Planned',
    icon: ClockIcon,
    className:
      'bg-violet-200 text-violet-900 dark:bg-violet-900 dark:text-violet-200',
  },
  paused: {
    label: 'Paused',
    icon: PauseIcon,
    className: 'bg-amber-900 text-amber-300',
  },
  canceled: {
    label: 'Canceled',
    icon: ProhibitIcon,
    className: 'bg-muted text-muted-foreground',
  },
  error: {
    label: 'Unsuccessful',
    icon: XIcon,
    className: 'bg-red-900 text-red-300',
  },
} as const

const startedYear = 2023

async function Journey() {
  const milestones = (await cache.journey()).toSorted(
    (a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf()
  )

  return (
    <Timeline value={-1}>
      <TimelineItem step={0}>
        <TimelineHeader>
          <TimelineDate dateTime={String(startedYear)} className='text-sm'>
            {startedYear}
          </TimelineDate>
          <TimelineTitle className='text-lg'>Started coding</TimelineTitle>
        </TimelineHeader>
        <TimelineIndicator className='grid place-items-center border-0 bg-primary text-primary-foreground'>
          <CheckIcon className='size-3' weight='bold' />
        </TimelineIndicator>
        <TimelineSeparator className='bg-border' />
      </TimelineItem>
      {milestones.map((milestone, index) => {
        const status = journeyStatus[milestone.status]
        const StatusIcon = status.icon
        return (
          <TimelineItem key={milestone.id} step={index + 1}>
            <TimelineHeader>
              <TimelineDate dateTime={milestone.date} className='text-sm'>
                {dayjs(milestone.date).format('MMM D, YYYY')}
              </TimelineDate>
              <TimelineTitle className='text-lg'>
                {milestone.sources[0] ? (
                  <a
                    href={milestone.sources[0]}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='underline-offset-4 hover:underline'
                  >
                    {milestone.title}
                  </a>
                ) : (
                  milestone.title
                )}
                <span className='sr-only'> — {status.label}</span>
              </TimelineTitle>
            </TimelineHeader>
            <TimelineContent className='space-y-3 text-base'>
              <p>{milestone.description}</p>
              {milestone.tech.length > 0 && (
                <div className='flex flex-wrap gap-2'>
                  {milestone.tech.map(tech => (
                    <Badge key={tech} variant='outline'>
                      {tech}
                    </Badge>
                  ))}
                </div>
              )}
              {(milestone.achievements.length > 0 ||
                milestone.sources.length > 1) && (
                <Accordion type='single' collapsible>
                  <AccordionItem value='details'>
                    <AccordionTrigger className='text-sm'>
                      Details
                      <span className='sr-only'> for {milestone.title}</span>
                    </AccordionTrigger>
                    <AccordionContent className='h-auto space-y-4 text-sm'>
                      {milestone.achievements.length > 0 && (
                        <ul className='list-disc space-y-2 pl-5'>
                          {milestone.achievements.map((achievement, i) => (
                            <li key={achievement}>
                              {milestone.sources[i + 1] ? (
                                <a
                                  href={milestone.sources[i + 1]}
                                  target='_blank'
                                  rel='noopener noreferrer'
                                >
                                  {achievement}
                                </a>
                              ) : (
                                achievement
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                      {milestone.sources
                        .slice(milestone.achievements.length + 1)
                        .map(source => (
                          <a
                            key={source}
                            href={source}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='block break-all'
                          >
                            {source}
                          </a>
                        ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              )}
            </TimelineContent>
            <TimelineIndicator
              className={cn(
                'grid place-items-center border-0',
                status.className
              )}
            >
              <StatusIcon
                className={cn(
                  'size-3',
                  milestone.status === 'pending' && 'motion-safe:animate-spin'
                )}
                weight='bold'
              />
            </TimelineIndicator>
            <TimelineSeparator className='bg-border' />
          </TimelineItem>
        )
      })}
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
