# Godson Ibeaka: portfolio

**Live site: https://portfolio-teal-sigma-77.vercel.app**

My portfolio site. It shows the projects I've built, with links to try them and read the code.

I'm a full-stack software engineer. I build Python and Go backends, and the React and Next.js screens
people use on top of them.

![The top of the portfolio site, with the introduction and the first project](docs/preview.png)

## Projects on the site

| Project | What it does | Built with | Links |
| --- | --- | --- | --- |
| **PaySplit** | Splits a salary into savings and transfers when it lands. Demo only, no real money moves. | Python, FastAPI, PostgreSQL, Next.js | [Site](https://paysplitapp.vercel.app), [code](https://github.com/Warmarth/paysplit-api) |
| **CACK-Pass** | Event tickets that can be checked at the door. Team project. | Next.js, React, Solidity | [Site](https://cackpass.vercel.app), [code](https://github.com/Warmarth/CACK-Pass) |
| **GreenCredit** | Helps a loan officer weigh up a small project. Team hackathon prototype. | Python, Streamlit, pandas | [Code](https://github.com/Hanan-shewakh/Greencredit) |
| **Folio** | A place for new developers to practise with a mentor. | Python, Flask, PostgreSQL, Next.js, TypeScript | [Site](https://folio-frontend-chi.vercel.app), [frontend](https://github.com/Warmarth/folio_frontend), [backend](https://github.com/Warmarth/folio) |
| **RAG Word** | Answers questions from your documents and cites the page. | Python, FastAPI, pgvector, Next.js | [Site](https://rag-word.vercel.app), [code](https://github.com/Warmarth/rag_word) |
| **AI Business Analyser** | Turns past sales into a forecast and a plain explanation. | Python, FastAPI, XGBoost | [Code](https://github.com/Warmarth/ai-business-analyser1) |
| **Clinic Booking** | Books clinic appointments without double bookings. | Python, FastAPI, SQLAlchemy | [Code](https://github.com/Warmarth/clinic-booking) |
| **Booker LN** | Keeps the record of a loan, from request to final payment. | Go, PostgreSQL, React, TypeScript | [Site](https://booker-loan-fn.onrender.com), private code |

## How this site is built

React, TypeScript, Tailwind CSS and Vite. It's a static site, so it needs no server, database or secret keys.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.13 or newer.

```bash
git clone https://github.com/Warmarth/portfolio.git
cd portfolio
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site while you work on it |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Makes the finished site in `dist/` |
| `npm run preview` | Shows the finished site on your computer |

## Change what's on the site

| To change | Edit |
| --- | --- |
| Projects and their links | `src/data/projects.ts` |
| Name, email, social links and work history | `src/data/profile.ts` |
| CV that visitors download | `public/Godson-Ibeaka-CV.pdf` (keep the name) |
| Project pictures | `public/screens/` |
| Introduction and About text | `src/App.tsx` |
| List of tools | `src/components/Skills.tsx` |

**When a project goes online,** find it in `src/data/projects.ts` and add its address. The "Open site" button
then appears by itself:

```ts
liveUrl: 'https://your-project.vercel.app',
```

**To add a project,** put a 1280 by 800 picture in `public/screens/`, then copy an existing entry in
`src/data/projects.ts` and change its details.

## Put it online

On [Vercel](https://vercel.com), import this repo and press **Deploy**. Vercel should recognise Vite, so the
settings can stay as they are.

## Contact

[Email](mailto:godsonibeaka@gmail.com), [LinkedIn](https://www.linkedin.com/in/ibeaka-sombinyerechukwu-29782823b), [X](https://x.com/cobbyfranky)
