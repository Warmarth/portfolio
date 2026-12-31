import { ProjectEntry } from './components/ProjectEntry'
import { Skills } from './components/Skills'
import { history, profile } from './data/profile'
import { projects } from './data/projects'

export default function App() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <a href="#projects" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to projects
      </a>

      <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6 text-lg">
        <span className="font-bold">{profile.name}</span>
        <nav aria-label="Main" className="flex gap-6">
          <a className="link" href="#projects">Projects</a>
          <a className="link" href="#about">About</a>
          <a className="link" href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="grid items-center gap-x-16 gap-y-12 pb-20 pt-10 lg:grid-cols-2 lg:pb-28 lg:pt-16">
          <div>
            <h1 className="max-w-[13ch] text-balance text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl">
              I studied human anatomy. Now I build software.
            </h1>
            <p className="mt-7 max-w-[46ch] text-xl leading-relaxed">
              I’m {profile.name}, a full-stack software engineer. I build Python and Go backends, and the
              React and Next.js screens people use on top of them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-lg">
              <a href="#projects" className="inline-flex min-h-12 items-center bg-ink px-5 font-medium text-paper hover:bg-blue">
                See my projects
              </a>
              <a href={profile.cv} download className="link">Download my CV</a>
              <a href={`mailto:${profile.email}`} className="link">Email me</a>
            </div>
          </div>
          <Skills />
        </section>

        <section id="projects" className="scroll-mt-6">
          <h2 className="pb-8 text-5xl font-extrabold tracking-tight">Projects</h2>
          {projects.map((project) => (
            <ProjectEntry key={project.name} project={project} />
          ))}
        </section>

        <section id="about" className="scroll-mt-6 border-t border-ink py-16 md:grid md:grid-cols-2 md:gap-x-16">
          <h2 className="text-5xl font-extrabold tracking-tight">About</h2>
          <div className="mt-6 max-w-[60ch] space-y-4 text-xl leading-relaxed md:mt-0">
            <p>
              I like to understand how things work from the ground up, from HTTP and databases to the code
              in between. I also teach programming, which keeps my explanations clear.
            </p>
            <p>Right now I’m going deeper into backend architecture and machine learning.</p>
            <ul className="space-y-6 pt-6">
              {history.map(({ title, place, when, detail }) => (
                <li key={title}>
                  <h3 className="font-bold leading-snug">{title}</h3>
                  <p>{place}{when && <span className="font-serif italic">, {when}</span>}</p>
                  {detail && <p className="text-lg">{detail}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="scroll-mt-6 border-t border-ink py-16">
        <h2 className="text-5xl font-extrabold tracking-tight">Contact</h2>
        <a href={`mailto:${profile.email}`} className="link mt-6 inline-block break-all text-2xl sm:text-4xl">
          {profile.email}
        </a>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-xl">
          <li><a className="link" href={profile.cv} download>Download my CV</a></li>
          {profile.links.map(({ label, url }) => (
            <li key={label}><a className="link" href={url}>{label}</a></li>
          ))}
        </ul>
      </footer>
    </div>
  )
}
