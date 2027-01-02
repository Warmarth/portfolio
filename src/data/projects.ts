export type Project = {
  name: string
  summary: string
  detail: string
  tools: string[]
  /** A picture of the real app, 1280 by 800, kept in public/screens. */
  image: { src: string; alt: string }
  /**
   * The address of the running site. Leave it out until the project is online:
   * the "Open site" button appears by itself once this is filled in.
   */
  liveUrl?: string
  /** Leave empty when the code is private. */
  code: { label: string; url: string }[]
  videoUrl?: string
  /** A short line shown beside the buttons. */
  note?: string
}

/** The projects on the page, in the order they appear. */
export const projects: Project[] = [
  {
    name: 'PaySplit',
    summary: 'Splits a salary into savings and transfers the moment it lands.',
    detail:
      'You set the rules once. When pay arrives, they run in order, and every naira is written to a double-entry ledger whose entries must always add up to zero.',
    tools: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'Paystack'],
    image: { src: '/screens/paysplit.webp', alt: 'PaySplit home page with a preview of the salary dashboard' },
    liveUrl: 'https://paysplitapp.vercel.app',
    code: [{ label: 'View code', url: 'https://github.com/Warmarth/paysplit-api' }],
    videoUrl: 'https://drive.google.com/file/d/1eg1_PnbIs8n5KMqsZZspzAxX9hEuEQiv/view?usp=sharing',
    note: 'Demo only. No real money moves.',
  },
  {
    name: 'CACK-Pass',
    summary: 'Event tickets that can be checked at the door.',
    detail:
      'Organisers list events and guests carry a ticket that can be verified on entry. Built by a team of four. I worked on the frontend and integration.',
    tools: ['Next.js', 'React', 'Tailwind CSS', 'Solidity'],
    image: { src: '/screens/cack-pass.webp', alt: 'CACK-Pass home page with a button to browse events' },
    liveUrl: 'https://cackpass.vercel.app',
    code: [{ label: 'View code', url: 'https://github.com/Warmarth/CACK-Pass' }],
  },
  {
    name: 'GreenCredit',
    summary: 'Helps a loan officer weigh up a small project, even when some facts are missing.',
    detail:
      'Scores a project out of 100 from its chance of repayment and how well it uses resources. It supports the decision and never makes it. Built by a team of three at the 10Alytics Global Hackathon 2026. I built the app.',
    tools: ['Python', 'Streamlit', 'pandas', 'Plotly'],
    image: { src: '/screens/greencredit.webp', alt: 'GreenCredit result showing a score of 90 out of 100 and its breakdown' },
    code: [{ label: 'View code', url: 'https://github.com/Hanan-shewakh/Greencredit' }],
    note: 'Hackathon prototype.',
  },
  {
    name: 'Folio',
    summary: 'A place for new developers to practise with a mentor.',
    detail:
      'Learners solve coding exercises, get feedback from an AI reviewer and earn points. Mentors set exercises, review the code and chat with the learners they take on.',
    tools: ['Python', 'Flask', 'PostgreSQL', 'Next.js', 'TypeScript', 'Groq'],
    image: { src: '/screens/folio.webp', alt: 'A learner\'s code on Folio with feedback from their mentor' },
    liveUrl: 'https://folio-frontend-chi.vercel.app',
    code: [
      { label: 'View frontend code', url: 'https://github.com/Warmarth/folio_frontend' },
      { label: 'View backend code', url: 'https://github.com/Warmarth/folio' },
    ],
  },
  {
    name: 'RAG Word',
    summary: 'Ask your documents a question and see the page the answer came from.',
    detail:
      'Upload PDFs or Word files and ask in plain language. Answers come only from those files, with citations. If the answer is not there, it says so.',
    tools: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Next.js', 'Gemini'],
    image: { src: '/screens/rag-word.webp', alt: 'RAG Word home page explaining upload, ask and check' },
    liveUrl: 'https://rag-word.vercel.app',
    code: [{ label: 'View code', url: 'https://github.com/Warmarth/rag_word' }],
  },
  {
    name: 'AI Business Analyser',
    summary: 'Turns past sales into a forecast and a plain explanation.',
    detail:
      'Give it a file of sales records. A trained model forecasts demand, and an AI writer explains what the numbers mean in everyday language.',
    tools: ['Python', 'FastAPI', 'XGBoost', 'pandas', 'PostgreSQL', 'Groq'],
    image: { src: '/screens/ai-business-analyser.webp', alt: 'The AI Business Analyser API page for uploading a sales file' },
    code: [{ label: 'View code', url: 'https://github.com/Warmarth/ai-business-analyser1' }],
  },
  {
    name: 'Clinic Booking',
    summary: 'Book or cancel a clinic appointment without double bookings.',
    detail:
      'Patients pick an open slot and manage their bookings. The database allows one confirmed booking per slot, and a repeated request never books twice.',
    tools: ['Python', 'FastAPI', 'SQLAlchemy'],
    image: { src: '/screens/clinic-booking.webp', alt: 'Clinic Booking list of open appointment slots' },
    code: [{ label: 'View code', url: 'https://github.com/Warmarth/clinic-booking' }],
  },
  {
    name: 'Booker LN',
    summary: 'Keeps the record of a loan, from request to final payment.',
    detail:
      'Borrowers verify who they are, accept the terms and upload payment receipts. An admin confirms each one, and both sides are notified at every step. The app keeps records and never handles the money itself.',
    tools: ['Go', 'PostgreSQL', 'React', 'TypeScript'],
    image: { src: '/screens/booker-ln.webp', alt: 'Booker LN dashboard with a sample loan, the amount owed and the latest notifications' },
    liveUrl: 'https://booker-loan-fn.onrender.com',
    code: [],
    note: 'The code for this one is private.',
  },
]
