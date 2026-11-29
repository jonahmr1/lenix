'use client'

import { useState } from 'react'
import { Bar, BarChart, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import type { Language } from '@/lib/types'

export function LanguagesChart({
  languages,
}: {
  languages: (Language & { color: string })[]
}) {
  const [legendPortal, setLegendPortal] = useState<HTMLDivElement | null>(null)
  const config = Object.fromEntries(
    languages.map((language, index) => [
      `language${index}`,
      {
        label: language.name,
        color: language.color,
      },
    ])
  ) satisfies ChartConfig
  const data = [
    {
      category: 'Code bytes',
      ...Object.fromEntries(
        languages.map((language, index) => [`language${index}`, language.bytes])
      ),
    },
  ]

  return (
    <div className='mt-5'>
      <ChartContainer config={config} className='aspect-auto h-10 w-full'>
        <BarChart
          accessibilityLayer
          data={data}
          layout='vertical'
          stackOffset='expand'
          barSize={24}
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        >
          <XAxis type='number' domain={[0, 1]} hide />
          <YAxis type='category' dataKey='category' hide />
          <ChartTooltip
            shared={false}
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          {legendPortal && (
            <ChartLegend
              portal={legendPortal}
              itemSorter={null}
              content={
                <ChartLegendContent className='block columns-2 gap-x-6 text-sm sm:columns-4 [&>div]:mb-2 [&>div]:break-inside-avoid' />
              }
            />
          )}
          {languages.map((language, index) => (
            <Bar
              key={language.name}
              dataKey={`language${index}`}
              name={language.name}
              stackId='languages'
              fill={language.color}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ChartContainer>
      <div ref={setLegendPortal} />
    </div>
  )
}
