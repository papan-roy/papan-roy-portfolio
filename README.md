# Papan Roy — Portfolio

Personal portfolio of **Papan Roy**, Java Backend Developer (Java · Spring Boot · Spring AI).
Built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

- GitHub: https://github.com/papan-roy
- LinkedIn: https://www.linkedin.com/in/papan-roy/
- Email: papanroy641@gmail.com

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

No environment variables are required. To turn on the extras (contact-form email,
AI chatbot, blog, newsletter), copy `.env.example` to `.env.local` and fill in the keys you need.

## Deploy (free) on Vercel

1. Push this folder to a new GitHub repo (e.g. `papan-roy/portfolio`).
2. Go to https://vercel.com → **Add New Project** → import the repo → **Deploy**.
3. In Vercel → Settings → Environment Variables, set `NEXT_PUBLIC_SITE_URL` to your live URL
   (and any optional keys from `.env.example`), then redeploy.

## Where to edit your content

| What | File |
|---|---|
| Name, email, phone, social links | `src/constants/strings.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Education & certification | `src/data/education.ts` |
| Experience / internship | `src/data/experience.ts` |
| Services | `src/data/services.ts` |
| Hero text | `src/Components/Home/HomeSection.tsx` |
| About text | `src/Components/Home/AboutSection.tsx` |
| Profile photo | replace `public/PapanRoy.webp` (square image) |
| Resume | replace `public/Papan-Roy-Resume.pdf` |

### To-do

- Add your real photo as `public/PapanRoy.webp`.
- Put each project's own repo URL in `githubUrl` in `src/data/projects.ts`
  (currently they point to your GitHub profile).
