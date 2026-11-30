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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  TimelineItem,
  TimelineHeader,
  TimelineDate,
  TimelineTitle,
  TimelineIndicator,
  TimelineSeparator,
  TimelineContent,
} from '@/components/reui/timeline'
import type { Tables } from '@/supabase/types'
import { Badge } from '../ui/badge'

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

export function JourneyMilestone({
  milestone,
  step,
}: {
  milestone: Omit<Tables<'journey'>, 'created_at'>
  step: number
}) {
  const status = journeyStatus[milestone.status]
  const StatusIcon = status.icon
  return (
    <TimelineItem step={step}>
      <TimelineHeader>
        <div className='flex flex-wrap items-baseline gap-x-3'>
          <TimelineDate dateTime={milestone.date} className='text-sm'>
            {milestone.date.length === 4
              ? milestone.date
              : dayjs(milestone.date).format('MMM D, YYYY')}
          </TimelineDate>
          {milestone.status !== 'success' && (
            <span className='text-sm text-muted-foreground'>
              {status.label}
            </span>
          )}
        </div>
        <TimelineTitle
          className={cn(
            'text-base font-medium',
            milestone.status === 'success' && 'text-xl font-semibold'
          )}
        >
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
      {(milestone.description ||
        milestone.tech.length > 0 ||
        milestone.achievements.length > 0 ||
        milestone.sources.length > 1) && (
        <TimelineContent className='space-y-3 text-base'>
          {milestone.description && <p>{milestone.description}</p>}
          {milestone.tech.length > 0 && (
            <ul
              aria-label='Technologies'
              className='flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground'
            >
              {milestone.tech.map(tech => (
                <Badge variant='outline' key={tech}>
                  {tech}
                </Badge>
              ))}
            </ul>
          )}
          {(milestone.achievements.length > 0 ||
            milestone.sources.length > milestone.achievements.length + 1) && (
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
      )}
      <TimelineIndicator
        className={cn(
          'grid place-items-center border border-current',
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
}
