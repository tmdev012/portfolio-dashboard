import React, { useState, useEffect } from 'react'

const GITHUB_USER = 'tmdev012'
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=30&sort=pushed`

const REPO_META = {
  'ollama-local': { icon: '🤖', color: 'from-blue-600 to-cyan-500', tag: 'AI/CLI' },
  'ai-gateway': { icon: '🌐', color: 'from-indigo-600 to-blue-500', tag: 'API' },
  'contract-engine': { icon: '📄', color: 'from-purple-600 to-pink-500', tag: 'Legal' },
  'compliance-dashboard': { icon: '✅', color: 'from-green-600 to-emerald-500', tag: 'Audit' },
  'saas-billing': { icon: '💳', color: 'from-orange-600 to-amber-500', tag: 'Fintech' },
  'observability-stack': { icon: '📊', color: 'from-red-600 to-orange-500', tag: 'DevOps' },
  'api-marketplace': { icon: '🏪', color: 'from-violet-600 to-purple-500', tag: 'Platform' },
  'ml-pipeline': { icon: '🧠', color: 'from-teal-600 to-cyan-500', tag: 'ML' },
  'devops-pipeline': { icon: '⚙️', color: 'from-gray-600 to-slate-500', tag: 'CI/CD' },
  'kanban-pmo': { icon: '📋', color: 'from-sky-600 to-blue-500', tag: 'PM' },
  'portfolio-dashboard': { icon: '🖥️', color: 'from-fuchsia-600 to-pink-500', tag: 'Frontend' },
}

function StatCard({ label, value, sub }) {
  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
      <div className="text-3xl font-bold text-blue-400">{value}</div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
      {sub && <div className="text-xs text-gray-600 mt-1">{sub}</div>}
    </div>
  )
}

function RepoCard({ repo }) {
  const meta = REPO_META[repo.name] || { icon: '📦', color: 'from-gray-600 to-gray-500', tag: 'Other' }
  const pushed = new Date(repo.pushed_at).toLocaleDateString('en-ZA')

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover block bg-gray-900/60 border border-gray-800 rounded-xl overflow-hidden"
      style={{ animationDelay: `${Math.random() * 0.3}s` }}
    >
      <div className={`h-2 bg-gradient-to-r ${meta.color}`} />
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">{meta.icon}</span>
            <h3 className="font-semibold text-white text-lg">{repo.name}</h3>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${meta.color} text-white font-medium`}>
            {meta.tag}
          </span>
        </div>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {repo.description || 'Production-grade microservice'}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-3">
            {repo.language && (
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-400 inline-block"></span>
                {repo.language}
              </span>
            )}
            <span>⭐ {repo.stargazers_count}</span>
          </div>
          <span>Updated {pushed}</span>
        </div>
      </div>
    </a>
  )
}

function WorkflowBadge({ name, status }) {
  const colors = {
    active: 'bg-green-500/20 text-green-400 border-green-500/30',
    pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  }
  return (
    <span className={`text-xs px-2 py-1 rounded-full border ${colors[status] || colors.active}`}>
      {name}
    </span>
  )
}

export default function App() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetch(API_URL)
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setRepos(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = filter === 'all'
    ? repos
    : repos.filter(r => (REPO_META[r.name]?.tag || '').toLowerCase().includes(filter))

  const totalIssues = repos.reduce((sum, r) => sum + (r.open_issues_count || 0), 0)
  const languages = [...new Set(repos.map(r => r.language).filter(Boolean))]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-lg">T</div>
            <div>
              <h1 className="font-bold text-white text-lg">tmdev012</h1>
              <p className="text-xs text-gray-500">Engineering Portfolio</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <WorkflowBadge name="CI/CD" status="active" />
            <WorkflowBadge name="E2E" status="active" />
            <WorkflowBadge name="Auto-Close" status="active" />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="animate-fade-in-up">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Production-Grade Microservices
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            AI-powered tools, SaaS platforms, and DevOps infrastructure.
            Every repo has CI/CD, e2e tests, architecture diagrams, and ADRs.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <StatCard label="Repositories" value={repos.length} sub="all production-grade" />
          <StatCard label="Open Issues" value={totalIssues} sub="auto-closed by CI" />
          <StatCard label="Languages" value={languages.length} sub={languages.slice(0, 3).join(', ')} />
          <StatCard label="Workflows" value={repos.length * 3} sub="CI + E2E + Auto-Close" />
        </div>
      </section>

      {/* Filter */}
      <section className="max-w-7xl mx-auto px-6 pb-4">
        <div className="flex gap-2 flex-wrap">
          {['all', 'ai', 'api', 'devops', 'fintech', 'ml'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {f === 'all' ? 'All' : f.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      {/* Repo Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading repositories...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(repo => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center text-gray-600 text-sm">
        Built with Vite + React + Tailwind + FastAPI — Hosted on Vercel
      </footer>
    </div>
  )
}
