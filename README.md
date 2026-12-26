# Somesh Pandey — Developer Portfolio

Personal portfolio built with **Next.js 15**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.

## Featured Projects

1. **Landlogy** — Multi-surface real estate & land advisory monorepo (React, TypeScript, Express, PostgreSQL, Sequelize).
2. **WhatsApp Multi-Agent Debate Bot** — Stateless LangGraph.js multi-agent pipeline (For, Against, Judge) over Twilio WhatsApp webhooks.
3. **Whispr** — Real-time messaging platform powered by Socket.io 4, Express 5, MongoDB, and Cloudinary.
4. **Campus Complaint Management System (CCMS)** — Role-based university grievance redressal portal with Mapbox and JWT auth.

## Run Locally

```bash
npm install
npm run dev
```

Create `.env.local` for the contact form:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
```

## Updating Content

- **Projects, experience, education, links:** edit [`src/lib/projectsData.js`](src/lib/projectsData.js).
- **Resume PDF:** replace `public/Somesh_Pandey_Resume.pdf` (keeping the filename or updating `profile.resumePath` in `src/lib/projectsData.js`).
