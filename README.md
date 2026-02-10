# Portfolio Dashboard

> **Live Vite + React + FastAPI dashboard** for the tmdev012 engineering portfolio.

[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![Vercel](https://img.shields.io/badge/Hosted-Vercel-000?logo=vercel)](https://vercel.com)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

## Features

| Feature | Description |
|---------|-------------|
| **Repo Grid** | Cards for all 18 repos with tags, languages, push dates |
| **Live Stats** | Total repos, issues, languages, workflows — fetched from GitHub API |
| **Filter** | Filter by category: AI, API, DevOps, Fintech, ML |
| **Dark Mode** | Full dark theme with animated gradients |
| **FastAPI Backend** | `/api/repos`, `/api/stats`, `/api/health` endpoints |
| **Vercel Deploy** | One-click deploy, serverless Python + static React |
| **Responsive** | Mobile-first, 1/2/3 column grid |

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  Vite/React │────▶│  Vercel Edge │────▶│ GitHub API  │
│  Frontend   │     │  + FastAPI   │     │ (public)    │
└─────────────┘     └──────────────┘     └─────────────┘
     │                    │
     │                    ▼
     │              ┌──────────┐
     └─────────────▶│ Browser  │
                    │ (Client) │
                    └──────────┘
```

## Quick Start

```bash
# Local dev
npm install
npm run dev

# FastAPI (optional, for /api routes locally)
pip install fastapi uvicorn
uvicorn api.index:app --reload --port 8000
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project → Select `portfolio-dashboard`
3. Vercel auto-detects Vite + Python — click **Deploy**
4. Done. Live at `https://portfolio-dashboard-<hash>.vercel.app`

## Revenue

> Portfolio showcase for consulting engagements. Demonstrates full-stack capability (React, Python, CI/CD, DevOps) to potential clients. **Expected: R15,000-30,000/month consulting pipeline**.
