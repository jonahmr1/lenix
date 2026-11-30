import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CURRENT_USERNAME } from '@/lib/utils'

export function Contact() {
  return (
    <section
      id='contact'
      className='bg-[#082e26] bg-[radial-gradient(ellipse_at_15%_10%,#165849,transparent_75%)] pt-[30px] pb-9 text-white [--primary-foreground:#103e33] [--primary:#a0ffed] min-[801px]:pt-[38px] min-[801px]:pb-[46px]'
    >
      <div className='mx-auto w-[calc(100%-48px)] max-w-[1120px] min-[801px]:w-[calc(100%-96px)]'>
        <h2 className='text-[clamp(1.8rem,6.8vw,2.5rem)] leading-[1.15] font-[650] tracking-[-.045em] min-[801px]:text-[clamp(2rem,5vw,3.5rem)]'>
          Have a role or an idea?
        </h2>
        <p className='mt-3 text-base text-[#dcf6ed] min-[801px]:mt-[7px]'>
          For job opportunities, freelance projects, or a conversation.
        </p>
        <div className='mt-5 flex flex-wrap items-center gap-[26px] min-[801px]:gap-[30px]'>
          <Button
            size='lg'
            asChild
            className='h-auto min-h-11 px-6 py-[9px] text-base font-semibold min-[801px]:px-[26px]'
          >
            <Link href='/contact'>Get in touch</Link>
          </Button>
          <a
            className='text-base text-white underline-offset-6 hover:underline'
            href={`https://github.com/${CURRENT_USERNAME}`}
            target='_blank'
            rel='noopener noreferrer'
          >
            GitHub
          </a>
          <a
            className='text-base text-white underline-offset-6 hover:underline'
            href='/resume.pdf'
            target='_blank'
            rel='noopener noreferrer'
          >
            Resume
          </a>
        </div>
      </div>
    </section>
  )
}
