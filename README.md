# Intelligent Agent PMB - Frontend

Frontend for the ISTTS admissions chatbot. It has two parts: the admin dashboard used by the PMB team to manage the chatbot, and the chat widget that is embedded in the ISTTS PMB website.

Live app: https://knowledgebasepmb-app.vercel.app/

The backend is in [agentpmb-be](https://github.com/merryfeby/istts-pmb-agent-api).

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

## What it does

**Admin dashboard**

- Manage the knowledge base the chatbot answers from (admissions documents and their ingestion).
- View token usage and cost: summary cards and breakdown tables, fed by the backend's monthly token usage endpoint.
- Responsive layout. On mobile the sidebar becomes a drawer.

**Chat widget**

- Chat interface for prospective students, built to be embedded as an iframe on the ISTTS PMB site.
- Resizes itself inside the host page. Because the iframe is cross-origin, the widget sends its size to the parent page with `postMessage`, and the widget's own sizing uses CSS `min()` so it fits small screens.
- Shows a disclaimer during the testing phase.

## How it fits together

```mermaid
flowchart LR
    S[Student] --> P[ISTTS PMB website]
    P -->|iframe| W[Chat widget]
    W --> API[Backend API<br/>agentpmb-be]

    A[Admin] --> D[Admin dashboard]
    D --> API

    API --> DB[(PostgreSQL + pgvector)]
    API --> G[Gemini]
```

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js, React |
| Language | TypeScript |
| Hosting | Vercel |
| Backend | FastAPI + Google ADK (separate repo) |


## Getting started

Requirements:

- Node.js 18 or newer
- A running instance of the backend, local or deployed

Install:

```bash
git clone https://github.com/merryfeby/pmb-agent-fe.git
cd pmb-agent-fe/knowledge-base-management-agentpmb

npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Run the dev server:

```bash
npm run dev
```

Open http://localhost:3000.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # lint
```

## Deployment

The app is deployed on Vercel. Since the Next.js app is in a subfolder, set **Root Directory** to `knowledge-base-management-agentpmb` in the Vercel project settings, and add the same environment variables there.

## Embedding the widget

Add an iframe to the host page that points to the widget route on the deployed app. The host page also needs a `message` listener that reads the size sent by the widget and applies it to the iframe. This is how the iframe height stays in sync despite being cross-origin.

## Related

- Backend: [agentpmb-be](https://github.com/merryfeby/agentpmb-be)
