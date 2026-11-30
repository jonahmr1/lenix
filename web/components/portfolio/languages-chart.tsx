'use client'

import { Bar, BarChart, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import type { Language } from '@/lib/types'
import { LanguagesList } from '@/components/portfolio/languages-list'

export function LanguagesChart({
  languages,
}: {
  languages: (Language & { color: string })[]
}) {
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
      <LanguagesList languages={languages} />
    </div>
  )
}
