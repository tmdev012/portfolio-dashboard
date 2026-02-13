"""FastAPI backend for portfolio dashboard — Vercel serverless."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json
import os
import urllib.request

app = FastAPI(title="Portfolio API", version="2.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

GITHUB_USER = "tmdev012"


@app.get("/api/repos")
def get_repos():
    """Fetch all public repos with metadata."""
    url = f"https://api.github.com/users/{GITHUB_USER}/repos?per_page=30&sort=pushed"
    req = urllib.request.Request(url, headers={"User-Agent": "portfolio-dashboard"})
    with urllib.request.urlopen(req) as resp:
        repos = json.loads(resp.read())
    return {
        "total": len(repos),
        "repos": [
            {
                "name": r["name"],
                "description": r.get("description", ""),
                "language": r.get("language"),
                "stars": r.get("stargazers_count", 0),
                "issues": r.get("open_issues_count", 0),
                "url": r.get("html_url"),
                "pushed": r.get("pushed_at"),
            }
            for r in repos
        ],
    }


@app.get("/api/telemetry")
def get_telemetry():
    """Serve AI infrastructure telemetry from exported snapshot."""
    tele_path = os.path.join(os.path.dirname(__file__), "..", "public", "telemetry.json")
    try:
        with open(tele_path) as f:
            return json.load(f)
    except FileNotFoundError:
        return {"error": "telemetry.json not found — run export-telemetry.sh"}


@app.get("/api/stats")
def get_stats():
    """Aggregate portfolio statistics."""
    url = f"https://api.github.com/users/{GITHUB_USER}/repos?per_page=30&sort=pushed"
    req = urllib.request.Request(url, headers={"User-Agent": "portfolio-dashboard"})
    with urllib.request.urlopen(req) as resp:
        repos = json.loads(resp.read())
    languages = list({r["language"] for r in repos if r.get("language")})
    total_stars = sum(r.get("stargazers_count", 0) for r in repos)
    total_issues = sum(r.get("open_issues_count", 0) for r in repos)
    return {
        "total_repos": len(repos),
        "total_stars": total_stars,
        "total_issues": total_issues,
        "languages": languages,
        "workflows_per_repo": 3,
        "total_workflows": len(repos) * 3,
    }


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "portfolio-dashboard", "version": "2.0.0"}
