// Server-side GitHub repository & README fetcher with hourly ISR revalidation.
// Gracefully handles API rate limits or offline builds without failing Next.js build.

import { caseStudies } from '../data/caseStudies.mjs';

export const GITHUB_USER = 'Aparnap2';
const GITHUB_API = 'https://api.github.com';
const REVALIDATE_SECONDS = 3600;

function getHeaders(accept = 'application/vnd.github+json') {
  const headers = {
    Accept: accept,
    'User-Agent': 'aparna-portfolio-app',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function fallbackRepos(limit) {
  return Object.values(caseStudies)
    .filter((study) => {
      const repoName = String(study.repo || '').split('/').filter(Boolean).pop() || study.slug;
      return repoName.toLowerCase() !== 'portfolio';
    })
    .slice(0, limit)
    .map((study) => {
      const repoName = String(study.repo || '').split('/').filter(Boolean).pop() || study.slug;
      return {
        name: repoName,
        full_name: `${GITHUB_USER}/${repoName}`,
        html_url: study.repo,
        description: study.tagline || study.problem || '',
        language: study.tech?.[0] || 'Engineering',
        stargazers_count: 0,
        forks_count: 0,
        pushed_at: null,
        topics: study.tech?.slice(0, 4) || [],
        isFallback: true,
      };
    });
}

export async function fetchTopRepos(limit = 10) {
  try {
    const resp = await fetch(
      `${GITHUB_API}/users/${GITHUB_USER}/repos?type=owner&sort=pushed&direction=desc&per_page=30`,
      {
        headers: getHeaders(),
        next: { revalidate: REVALIDATE_SECONDS },
      },
    );

    if (!resp.ok) {
      return { repos: fallbackRepos(limit), source: 'fallback' };
    }

    const data = await resp.json();
    if (!Array.isArray(data) || data.length === 0) {
      return { repos: fallbackRepos(limit), source: 'fallback' };
    }

    const filtered = data
      .filter(
        (repo) =>
          repo &&
          !repo.fork &&
          !repo.archived &&
          String(repo.name || '').toLowerCase() !== 'portfolio',
      )
      .sort((a, b) => new Date(b.pushed_at || 0).getTime() - new Date(a.pushed_at || 0).getTime())
      .slice(0, limit)
      .map((repo) => ({
        name: repo.name,
        full_name: repo.full_name,
        html_url: repo.html_url,
        description: repo.description || 'No description provided.',
        language: repo.language || null,
        stargazers_count: repo.stargazers_count || 0,
        forks_count: repo.forks_count || 0,
        pushed_at: repo.pushed_at || null,
        homepage: repo.homepage || null,
        default_branch: repo.default_branch || 'main',
        topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 5) : [],
        isFallback: false,
      }));

    return { repos: filtered, source: 'github' };
  } catch {
    return { repos: fallbackRepos(limit), source: 'fallback' };
  }
}

export async function fetchRepoDetail(repoName) {
  if (!repoName || !/^[A-Za-z0-9_.-]+$/.test(repoName)) {
    return { repo: null, readme: null, error: 'Invalid repository name.' };
  }

  try {
    const [repoResp, readmeResp] = await Promise.all([
      fetch(`${GITHUB_API}/repos/${GITHUB_USER}/${repoName}`, {
        headers: getHeaders(),
        next: { revalidate: REVALIDATE_SECONDS },
      }),
      fetch(`${GITHUB_API}/repos/${GITHUB_USER}/${repoName}/readme`, {
        headers: getHeaders('application/vnd.github.raw+json'),
        next: { revalidate: REVALIDATE_SECONDS },
      }),
    ]);

    if (!repoResp.ok) {
      return { repo: null, readme: null, error: `GitHub API returned ${repoResp.status}.` };
    }

    const repoData = await repoResp.json();
    const readme = readmeResp.ok ? await readmeResp.text() : null;

    return {
      repo: {
        name: repoData.name,
        full_name: repoData.full_name,
        html_url: repoData.html_url,
        description: repoData.description || '',
        language: repoData.language || null,
        stargazers_count: repoData.stargazers_count || 0,
        forks_count: repoData.forks_count || 0,
        pushed_at: repoData.pushed_at || null,
        homepage: repoData.homepage || null,
        default_branch: repoData.default_branch || 'main',
        topics: Array.isArray(repoData.topics) ? repoData.topics : [],
      },
      readme,
      error: null,
    };
  } catch {
    return { repo: null, readme: null, error: 'Unable to reach GitHub right now.' };
  }
}
