import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import Link from 'next/link'
import { Hero } from '@/components/portfolio/hero'
import { About } from '@/components/portfolio/about'
import { Approach } from '@/components/portfolio/approach'
import { SelectedWork } from '@/components/portfolio/selected-work'
import { ServerRecipes } from '@/components/portfolio/server-recipes'
import { JourneySection } from '@/components/portfolio/journey'
import { GithubStatsSection } from '@/components/portfolio/github-stats'
import { Contact } from '@/components/portfolio/contact'
import { Footer } from '@/components/portfolio/footer'
import { createAnon } from '@/supabase/common'

const body = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Lenix — AI Engineer',
  description:
    'Self-taught AI Engineer. Open to job opportunities and freelance projects.',
  alternates: { canonical: 'https://lenix.dev' },
}

async function Portfolio() {
  const { data: profile, error } = await createAnon()
    .from('portfolio')
    .select('*')
    .eq('id', 1)
    .single()
  if (error || !profile) {
    return (
      <div className='grid min-h-[70vh] content-center gap-4 p-12'>
        <h1>Portfolio temporarily unavailable</h1>
        <p>Please try again shortly.</p>
        <Link href='/contact'>Get in touch</Link>
      </div>
    )
  }
  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <Approach approach={profile.approach} />
      <SelectedWork projects={profile.projects} />
      <ServerRecipes />
      <JourneySection />
      <GithubStatsSection />
      <Contact />
      <Footer />
    </>
  )
}

export default () => (
  <main
    className={`not-typeset ${body.className} overflow-clip bg-background text-base leading-normal text-foreground antialiased [--primary-foreground:#103e33] [--primary:#a0ffed] [--ring:#278772] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-6 [&_a:focus-visible]:outline-[#278772]`}
  >
    <Suspense
      fallback={
        <div
          className='grid min-h-[70vh] content-center gap-4 p-12'
          role='status'
        >
          Loading portfolio…
        </div>
      }
    >
      <Portfolio />
    </Suspense>
  </main>
)
