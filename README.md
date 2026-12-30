# Portfolio

The portfolio site of Godson Ibeaka. React, TypeScript, Vite and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Put a project online

When a project gets a live address, open `src/data/projects.ts`, find the project and add one line:

```ts
liveUrl: 'https://your-project.vercel.app',
```

The "Open site" button appears by itself. To add a new project, copy an existing entry in the same file
and put a 1280 by 800 picture of the app in `public/screens`.

Your name, email and social links are in `src/data/profile.ts`.

## Build

```bash
npm run lint
npm run build   # output goes to dist/
```
