// Server-side Medium RSS feed fetcher for https://medium.com/@aparnapradhan01
// Parses XML directly without relying on third-party proxies like rss2json.

export const MEDIUM_HANDLE = 'aparnapradhan01';
export const MEDIUM_PROFILE_URL = `https://medium.com/@${MEDIUM_HANDLE}`;
const MEDIUM_RSS_URL = `https://medium.com/feed/@${MEDIUM_HANDLE}`;
const REVALIDATE_SECONDS = 3600;

function extractTag(xml, tag) {
  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  if (!match) return '';
  return match[1]
    .replace(/^<!\[CDATA\[/, '')
    .replace(/\]\]>$/, '')
    .trim();
}

function stripHtml(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export async function fetchMediumPosts(limit = 6) {
  try {
    const resp = await fetch(MEDIUM_RSS_URL, {
      headers: {
        Accept: 'application/rss+xml, application/xml, text/xml',
        'User-Agent': 'aparna-portfolio-app',
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!resp.ok) {
      return { posts: [], source: 'unavailable' };
    }

    const xml = await resp.text();
    const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];

    const posts = itemMatches.slice(0, limit).map((itemXml) => {
      const title = stripHtml(extractTag(itemXml, 'title'));
      const link = extractTag(itemXml, 'link');
      const pubDate = extractTag(itemXml, 'pubDate');
      const desc = stripHtml(extractTag(itemXml, 'description') || extractTag(itemXml, 'content:encoded'));
      const snippet = desc.length > 160 ? `${desc.slice(0, 157)}…` : desc;
      const categories = (itemXml.match(/<category>([\s\S]*?)<\/category>/gi) || [])
        .map((c) => stripHtml(c))
        .filter(Boolean)
        .slice(0, 3);

      return {
        title: title || 'Untitled article',
        link: /^https?:\/\//i.test(link) ? link : MEDIUM_PROFILE_URL,
        pubDate: pubDate || null,
        snippet,
        categories,
      };
    });

    return { posts, source: posts.length > 0 ? 'medium' : 'empty' };
  } catch {
    return { posts: [], source: 'unavailable' };
  }
}
