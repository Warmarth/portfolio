import type { Project } from '../data/projects'

const button = 'inline-flex min-h-11 items-center border-2 border-ink px-4 text-lg font-medium'

export function ProjectEntry({ project }: { project: Project }) {
  const { name, summary, detail, tools, image, liveUrl, code, videoUrl, note } = project
  return (
    <article className="grid items-center gap-x-16 gap-y-8 border-t border-ink py-12 md:grid-cols-2 md:py-16">
      <img src={image.src} alt={image.alt} width={1280} height={800} loading="lazy" className="h-auto w-full border border-ink" />
      <div>
        <h3 className="text-4xl font-extrabold leading-none tracking-tight">{name}</h3>
        <p className="mt-4 max-w-[34ch] text-2xl leading-snug">{summary}</p>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">{detail}</p>
        <p className="mt-4 font-serif text-lg italic">{tools.join(', ')}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {liveUrl && (
            <a href={liveUrl} className={`${button} bg-ink text-paper hover:border-blue hover:bg-blue`} aria-label={`Open the ${name} site`}>
              Open site
            </a>
          )}
          {code.map(({ label, url }) => (
            <a key={url} href={url} className={`${button} hover:bg-white`} aria-label={`${label} for ${name}`}>
              {label}
            </a>
          ))}
          {videoUrl && (
            <a href={videoUrl} className={`${button} hover:bg-white`} aria-label={`Watch the ${name} demo`}>
              Watch demo
            </a>
          )}
          {note && <span className="text-lg">{note}</span>}
        </div>
      </div>
    </article>
  )
}
