import { Separator } from '@/components/ui/separator'
import type { Tables } from '@/supabase/types'

export function About({
  profile,
}: {
  profile: Pick<Tables<'portfolio'>, 'bio' | 'ambition' | 'interests'>
}) {
  return (
    <section
      id='about'
      aria-labelledby='about-title'
      className={`mx-auto w-[calc(100%-48px)] max-w-[1120px] pb-[30px] min-[801px]:w-[calc(100%-96px)] min-[801px]:pb-13`}
    >
      <div className='flex items-center gap-5 min-[801px]:gap-[26px]'>
        <h2
          id='about-title'
          className='shrink-0 text-base font-[650] tracking-[-.035em] min-[801px]:text-lg'
        >
          A little about me
        </h2>
        <Separator className='flex-1' />
      </div>
      <div className='pt-4 min-[801px]:ml-[25%] min-[801px]:pt-[22px]'>
        <p className='text-[clamp(1.3rem,4.6vw,1.8rem)] leading-[1.35] tracking-[-.035em] min-[801px]:text-[clamp(1.45rem,3.3vw,2.35rem)] min-[801px]:leading-tight'>
          {profile.bio}
        </p>
        <p className='mt-4 text-base leading-normal tracking-[-.02em] min-[801px]:mt-[18px] min-[801px]:text-[1.05rem]'>
          {profile.ambition}
        </p>
      </div>
      <div className='mt-7 grid items-baseline gap-3.5 min-[801px]:mt-11 min-[801px]:grid-cols-[22%_1fr] min-[801px]:gap-[3%]'>
        <h3 className='flex shrink-0 items-center gap-5 text-base font-[650] tracking-[-.035em] min-[801px]:text-lg'>
          AFK
          <Separator className='flex-1' />
        </h3>
        <ul className='flex flex-wrap justify-start gap-x-[18px] gap-y-2 min-[801px]:flex-nowrap min-[801px]:justify-between min-[801px]:gap-0'>
          {profile.interests.map(interest => (
            <li
              key={interest}
              className='text-base min-[801px]:flex-1 min-[801px]:border-l min-[801px]:border-border min-[801px]:text-center min-[801px]:text-[1.1rem] min-[801px]:first:border-0 min-[801px]:first:text-left min-[801px]:last:text-right'
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
