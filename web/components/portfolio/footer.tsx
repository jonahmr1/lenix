import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const packages = [
  { name: 'NPM', href: 'https://www.npmjs.com/~lenixdev', icon: 'npm' },
  {
    name: 'LuaRocks',
    href: 'https://luarocks.org/modules/lenixdev/lenix',
    icon: 'lua',
  },
  { name: 'RustCrates', href: 'https://docs.rs/lenix', icon: 'docsdotrs' },
  { name: 'JSR', href: 'https://jsr.io/@lenix/lenix', icon: 'jsr' },
]

export function Footer() {
  return (
    <footer className='border-t border-border [--primary:var(--foreground)]'>
      <div className='mx-auto flex w-[calc(100%-48px)] max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 min-[801px]:w-[calc(100%-96px)]'>
        <nav
          aria-label='Published packages'
          className='flex flex-wrap items-center'
        >
          {packages.map(pkg => (
            <Tooltip key={pkg.name}>
              <TooltipTrigger asChild>
                <Button variant='ghost' size='icon' asChild>
                  <a
                    href={pkg.href}
                    aria-label={pkg.name}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <img
                      src={`https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/${pkg.icon}.svg`}
                      width={20}
                      height={20}
                      alt=''
                      className='size-5 dark:invert'
                    />
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent>{pkg.name}</TooltipContent>
            </Tooltip>
          ))}
          <a
            href='https://www.npmjs.com/package/lenix'
            target='_blank'
            rel='noopener noreferrer'
            className='ml-3'
          >
            <img
              src='https://img.shields.io/npm/d18m/lenix'
              alt='lenix npm downloads over the last 18 months'
              width={75}
              height={20}
            />
          </a>
        </nav>
        <nav aria-label='Footer' className='flex flex-wrap items-center'>
          <Button variant='link' asChild>
            <Link href='/docs'>Documentation</Link>
          </Button>
          <Button variant='link' asChild>
            <Link href='/legal'>Legal</Link>
          </Button>
        </nav>
      </div>
    </footer>
  )
}
