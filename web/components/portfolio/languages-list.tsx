import type { Language } from '@/lib/types'

const percentage = new Intl.NumberFormat('en', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function LanguagesList({
  languages,
}: {
  languages: (Language & { color: string })[]
}) {
  const total = languages.reduce((sum, language) => sum + language.bytes, 0)
  const rows: (typeof languages)[] = []
  for (
    let start = 0, size = 1;
    start < languages.length;
    start += size, size++
  ) {
    rows.push(languages.slice(start, start + size))
  }
  const sizes = [
    'text-4xl font-semibold',
    'text-2xl font-medium',
    'text-xl',
    'text-lg',
  ]

  return (
    <div
      aria-label='Languages ranked by repository usage'
      className='my-6 grid gap-5'
    >
      {rows.map((row, rowIndex) => (
        <ul
          key={rowIndex}
          className={`flex flex-wrap items-baseline justify-center gap-x-6 gap-y-3 ${sizes[rowIndex] ?? 'text-base'}`}
        >
          {row.map(language => {
            const share = total > 0 ? language.bytes / total : 0

            return (
              <li key={language.name} className='flex items-center gap-2'>
                <span
                  aria-hidden='true'
                  className='size-2 shrink-0 rounded-[2px]'
                  style={{ backgroundColor: language.color }}
                />
                <span>{language.name}</span>
                <span className='text-xs font-normal text-muted-foreground tabular-nums'>
                  {share > 0 && share < 0.0001
                    ? '<0.01%'
                    : percentage.format(share)}
                </span>
              </li>
            )
          })}
        </ul>
      ))}
    </div>
  )
}
