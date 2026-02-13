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

/* ── Small Components ── */

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
      <div className={`text-3xl font-bold ${accent || 'text-blue-400'}`}>{value}</div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
      {sub && <div className="text-xs text-gray-600 mt-1">{sub}</div>}
    </div>
  )
}

function StatusDot({ up }) {
  return (
    <span className={`inline-block w-2.5 h-2.5 rounded-full ${up ? 'bg-green-500 shadow-green-500/50 shadow-sm animate-pulse' : 'bg-red-500'}`} />
  )
}

function RepoCard({ repo }) {
  const meta = REPO_META[repo.name] || { icon: '📦', color: 'from-gray-600 to-gray-500', tag: 'Other' }
  const pushed = new Date(repo.pushed_at).toLocaleDateString('en-ZA')
  return (
    <a href={repo.html_url} target="_blank" rel="noopener noreferrer"
      className="card-hover block bg-gray-900/60 border border-gray-800 rounded-xl overflow-hidden">
      <div className={`h-2 bg-gradient-to-r ${meta.color}`} />
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">{meta.icon}</span>
            <h3 className="font-semibold text-white text-lg">{repo.name}</h3>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${meta.color} text-white font-medium`}>{meta.tag}</span>
        </div>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{repo.description || 'Production-grade microservice'}</p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-3">
            {repo.language && <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />{repo.language}</span>}
            <span>⭐ {repo.stargazers_count}</span>
          </div>
          <span>Updated {pushed}</span>
        </div>
      </div>
    </a>
  )
}

function WorkflowBadge({ name, status }) {
  const c = status === 'active'
    ? 'bg-green-500/20 text-green-400 border-green-500/30'
    : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
  return <span className={`text-xs px-2 py-1 rounded-full border ${c}`}>{name}</span>
}

/* ── Histogram Bar ── */

function HistBar({ label, count, max }) {
  const pct = max > 0 ? (count / max) * 100 : 0
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-10 text-gray-500 text-right">{label}</span>
      <div className="flex-1 bg-gray-800 rounded-full h-4 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-700"
          style={{ width: `${pct}%` }} />
      </div>
      <span className="w-6 text-gray-500">{count}</span>
    </div>
  )
}

/* ── AI Infrastructure Panel ── */

function InfraPanel({ tele }) {
  if (!tele) return null
  const { system, inference, models, duration_histogram, mcp_tools } = tele
  const histMax = Math.max(...(duration_histogram || []).map(b => b.count), 1)

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <span className="text-3xl">⚡</span> AI Infrastructure — Live Telemetry
      </h2>

      {/* Status + Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <StatusDot up={system.ollama === 'up'} />
            <span className="text-sm text-gray-400">Ollama</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusDot up={system.grpc_pipeline === 'up'} />
            <span className="text-sm text-gray-400">gRPC Pipeline</span>
          </div>
          <div className="mt-3 text-xs text-gray-600">{system.db_tables} tables / {system.db_indexes} indexes</div>
        </div>

        <StatCard label="Total Queries" value={inference.total_queries} sub={`avg ${(inference.avg_duration_ms / 1000).toFixed(1)}s`} accent="text-cyan-400" />
        <StatCard label="Cache Entries" value={inference.cache_entries} sub={`${inference.cache_hits} hits (${inference.cache_hit_rate}%)`} accent="text-green-400" />
        <StatCard label="Response Data" value={`${(inference.total_response_bytes / 1024).toFixed(1)}K`} sub="total bytes generated" accent="text-purple-400" />
      </div>

      {/* Models + Histogram Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Model Distribution */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Model Distribution</h3>
          <div className="space-y-3">
            {(models || []).map(m => (
              <div key={m.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                  <span className="text-sm text-gray-300 font-mono">{m.name}</span>
                </div>
                <div className="text-xs text-gray-500">
                  {m.queries} queries / {(m.avg_ms / 1000).toFixed(1)}s avg
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Duration Histogram */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Response Time Distribution</h3>
          <div className="space-y-2">
            {(duration_histogram || []).map(b => (
              <HistBar key={b.bucket} label={b.bucket} count={b.count} max={histMax} />
            ))}
          </div>
        </div>
      </div>

      {/* MCP Tools */}
      {mcp_tools && mcp_tools.length > 0 && (
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5 mb-6">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">MCP Tool Groups</h3>
          <div className="flex flex-wrap gap-2">
            {mcp_tools.map(t => (
              <span key={t.name} className={`text-xs px-3 py-1.5 rounded-full border font-mono ${t.enabled ? 'bg-green-500/10 text-green-400 border-green-500/30' : 'bg-gray-800 text-gray-500 border-gray-700'}`}>
                {t.name} <span className="text-gray-600">({t.category})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

/* ── Query History ── */

function QueryHistory({ queries }) {
  if (!queries || queries.length === 0) return null
  return (
    <section className="max-w-7xl mx-auto px-6 pb-8">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span>📡</span> Recent Inference Queries
      </h3>
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800 text-gray-500 text-xs">
              <th className="text-left p-3 font-medium">Time</th>
              <th className="text-left p-3 font-medium">Model</th>
              <th className="text-left p-3 font-medium hidden md:table-cell">Prompt</th>
              <th className="text-right p-3 font-medium">Duration</th>
              <th className="text-right p-3 font-medium hidden sm:table-cell">Bytes</th>
            </tr>
          </thead>
          <tbody>
            {queries.map(q => (
              <tr key={q.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                <td className="p-3 text-gray-400 text-xs font-mono whitespace-nowrap">{q.timestamp?.slice(5, 16)}</td>
                <td className="p-3"><span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-mono">{q.model}</span></td>
                <td className="p-3 text-gray-300 text-xs truncate max-w-xs hidden md:table-cell">{q.prompt}</td>
                <td className="p-3 text-right font-mono text-xs">
                  <span className={q.duration_ms < 2000 ? 'text-green-400' : q.duration_ms < 5000 ? 'text-yellow-400' : 'text-red-400'}>
                    {(q.duration_ms / 1000).toFixed(1)}s
                  </span>
                </td>
                <td className="p-3 text-right text-gray-500 text-xs font-mono hidden sm:table-cell">{q.response_bytes || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* ── Commit Activity ── */

function CommitFeed({ commits }) {
  if (!commits || commits.length === 0) return null
  return (
    <section className="max-w-7xl mx-auto px-6 pb-8">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span>🔀</span> Recent Commits
      </h3>
      <div className="space-y-2">
        {commits.map((c, i) => (
          <div key={i} className="bg-gray-900/50 border border-gray-800 rounded-lg p-3 flex items-center gap-3">
            <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2 py-1 rounded">{c.hash}</span>
            <span className="text-sm text-gray-300 flex-1 truncate">{c.message}</span>
            <div className="flex items-center gap-2 text-xs text-gray-500 shrink-0">
              {c.lines_added > 0 && <span className="text-green-500">+{c.lines_added}</span>}
              {c.lines_deleted > 0 && <span className="text-red-500">-{c.lines_deleted}</span>}
              <span className="hidden sm:inline">{c.branch}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── Main App ── */

export default function App() {
  const [repos, setRepos] = useState([])
  const [tele, setTele] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetch(API_URL)
      .then(r => r.json())
      .then(data => { if (Array.isArray(data)) setRepos(data); setLoading(false) })
      .catch(() => setLoading(false))

    fetch('/telemetry.json')
      .then(r => r.json())
      .then(data => setTele(data))
      .catch(() => {})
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
            {tele && <>
              <WorkflowBadge name="Ollama" status={tele.system.ollama === 'up' ? 'active' : 'pending'} />
              <WorkflowBadge name="gRPC" status={tele.system.grpc_pipeline === 'up' ? 'active' : 'pending'} />
            </>}
            <WorkflowBadge name="CI/CD" status="active" />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="animate-fade-in-up">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Self-Hosted AI Infrastructure
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            gRPC automation pipeline running llama3.2 on CPU-only hardware. Zero cloud.
            Fully offline inference with O(log n) prompt caching, atomic file writes, and kanban-driven task orchestration.
          </p>
          {tele && (
            <p className="text-xs text-gray-600 mt-2">
              Telemetry snapshot: {new Date(tele.exported_at).toLocaleString('en-ZA')}
            </p>
          )}
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <StatCard label="Repositories" value={repos.length} sub="pushed to GitHub" />
          <StatCard label="AI Queries" value={tele?.inference.total_queries || '...'} sub={tele ? `${tele.inference.cache_hits} cache hits` : ''} accent="text-cyan-400" />
          <StatCard label="Languages" value={languages.length} sub={languages.slice(0, 3).join(', ')} />
          <StatCard label="Models" value={tele?.models?.length || '...'} sub={tele?.models?.map(m => m.name).join(', ') || ''} accent="text-green-400" />
        </div>
      </section>

      {/* AI Infrastructure Panel */}
      <InfraPanel tele={tele} />

      {/* Query History */}
      <QueryHistory queries={tele?.recent_queries} />

      {/* Commit Feed */}
      <CommitFeed commits={tele?.recent_commits} />

      {/* Filter */}
      <section className="max-w-7xl mx-auto px-6 pb-4">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="text-3xl">📦</span> Repositories
        </h2>
        <div className="flex gap-2 flex-wrap">
          {['all', 'ai', 'api', 'devops', 'fintech', 'ml'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === f ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}>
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
            {filtered.map(repo => <RepoCard key={repo.id} repo={repo} />)}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center text-gray-600 text-sm">
        Built with Vite + React + Tailwind — Telemetry via gRPC Pipeline + SQLite — Hosted on Vercel
      </footer>
    </div>
  )
}
