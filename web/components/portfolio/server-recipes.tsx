const recipes = [
  { name: 'QBox', file: 'qbox.yaml' },
  { name: 'Overextended', file: 'ox.yaml' },
]

export function ServerRecipes() {
  return (
    <section
      id='server-recipes'
      aria-labelledby='recipes-title'
      className='mx-auto w-[calc(100%-48px)] max-w-[1120px] py-8 min-[801px]:w-[calc(100%-96px)]'
    >
      <h2 id='recipes-title' className='text-xl font-semibold tracking-tight'>
        FiveM server recipes
      </h2>
      <ul className='mt-4 grid gap-4'>
        {recipes.map(({ name, file }) => {
          const url = `https://raw.githubusercontent.com/jonahmr1/lenix/refs/heads/main/lenixm/lenix_txAdminRecipes/${file}`
          return (
            <li key={file}>
              <h3 className='mb-1 text-sm font-medium'>{name}</h3>
              <a
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                className='break-all underline underline-offset-2'
              >
                <code className='relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold'>
                  {url}
                </code>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
