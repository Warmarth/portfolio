const groups = [
  { name: 'What people see', tools: 'React, Next.js, TypeScript, Tailwind CSS, Streamlit' },
  { name: 'What does the work', tools: 'Go, Python, FastAPI, Flask, Node.js' },
  { name: 'What remembers', tools: 'PostgreSQL, SQLite' },
]

/** The tools used in each part of an app, from the screen down to the data. */
export function Skills() {
  return (
    <dl className="border-b border-ink">
      {groups.map(({ name, tools }) => (
        <div key={name} className="border-t border-ink py-6">
          <dt className="font-serif text-3xl italic leading-tight">{name}</dt>
          <dd className="mt-2 text-xl leading-snug">{tools}</dd>
        </div>
      ))}
    </dl>
  )
}
