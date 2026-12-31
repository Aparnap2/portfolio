'use client';

import { Fragment, useState } from 'react';
import MermaidDiagram from './MermaidDiagram';

function safeHref(raw, repoFullName, defaultBranch) {
  const url = String(raw || '').trim();
  if (!url) return '#';
  if (/^(https?:|mailto:|#)/i.test(url)) return url;
  if (repoFullName && !url.startsWith('javascript:')) {
    const clean = url.replace(/^\.\//, '').replace(/^\//, '');
    return `https://github.com/${repoFullName}/blob/${defaultBranch || 'main'}/${clean}`;
  }
  return '#';
}

function safeImgSrc(raw, repoFullName, defaultBranch) {
  const url = String(raw || '').trim();
  if (!url || /^javascript:/i.test(url)) return null;
  if (/^https?:\/\//i.test(url)) return url;
  if (repoFullName) {
    const clean = url.replace(/^\.\//, '').replace(/^\//, '');
    return `https://raw.githubusercontent.com/${repoFullName}/${defaultBranch || 'main'}/${clean}`;
  }
  return null;
}

function renderInline(text, ctx, keyPrefix) {
  const tokens = [];
  const pattern =
    /(!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|~~[^~]+~~|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const part = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (part.startsWith('![')) {
      const m = part.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/);
      const src = m ? safeImgSrc(m[2], ctx.repoFullName, ctx.defaultBranch) : null;
      if (m && src) {
        tokens.push(
          // eslint-disable-next-line @next/next/no-img-element
          <img key={key} src={src} alt={m[1]} className="md-img" loading="lazy" />,
        );
      }
    } else if (part.startsWith('[')) {
      const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/);
      if (m) {
        const href = safeHref(m[2], ctx.repoFullName, ctx.defaultBranch);
        const external = /^https?:\/\//i.test(href);
        tokens.push(
          <a
            key={key}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
          >
            {renderInline(m[1], ctx, key)}
          </a>,
        );
      } else {
        tokens.push(part);
      }
    } else if (part.startsWith('`')) {
      tokens.push(
        <code key={key} className="md-inline-code">
          {part.slice(1, -1)}
        </code>,
      );
    } else if (part.startsWith('**')) {
      tokens.push(<strong key={key}>{renderInline(part.slice(2, -2), ctx, key)}</strong>);
    } else if (part.startsWith('~~')) {
      tokens.push(<del key={key}>{renderInline(part.slice(2, -2), ctx, key)}</del>);
    } else if (part.startsWith('*')) {
      tokens.push(<em key={key}>{renderInline(part.slice(1, -1), ctx, key)}</em>);
    }

    lastIndex = match.index + part.length;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens.map((token, i) =>
    typeof token === 'string' ? <Fragment key={`${keyPrefix}-t${i}`}>{token}</Fragment> : token,
  );
}

function parseTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function stripDarkSources(html) {
  return html
    .replace(/<source[^>]*prefers-color-scheme:\s*dark[^>]*\/?>/gi, '')
    .replace(/<\/?(?:picture|source|div|span|details|summary|center)[^>]*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');
}

function renderHtmlBlock(rawHtml, ctx, keyPrefix) {
  const cleaned = stripDarkSources(rawHtml).trim();
  if (!cleaned) return null;

  const nodes = [];
  const tagPattern = /(<a\s+[^>]*href="([^"]+)"[^>]*>\s*<img\s+[^>]*\/?>\s*<\/a>|<img\s+[^>]*\/?>|<h([1-6])[^>]*>([\s\S]*?)<\/h\3>|<p[^>]*>([\s\S]*?)<\/p>|<strong[^>]*>([\s\S]*?)<\/strong>|<a\s+[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>)/gi;
  let last = 0;
  let m;
  let idx = 0;

  while ((m = tagPattern.exec(cleaned)) !== null) {
    const gap = cleaned.slice(last, m.index).replace(/<[^>]+>/g, '').trim();
    if (gap) nodes.push(<span key={`${keyPrefix}-g${idx++}`}>{gap} </span>);

    const key = `${keyPrefix}-n${idx++}`;
    if (m[2] && /<img/i.test(m[1])) {
      const imgSrcM = m[1].match(/src="([^"]+)"/i);
      const imgAltM = m[1].match(/alt="([^"]*)"/i);
      const src = imgSrcM ? safeImgSrc(imgSrcM[1], ctx.repoFullName, ctx.defaultBranch) : null;
      const href = safeHref(m[2], ctx.repoFullName, ctx.defaultBranch);
      if (src) {
        nodes.push(
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="md-badge-link">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={imgAltM ? imgAltM[1] : ''} className="md-badge" loading="lazy" />
          </a>,
        );
      }
    } else if (/^<img/i.test(m[1])) {
      const imgSrcM = m[1].match(/src="([^"]+)"/i);
      const imgAltM = m[1].match(/alt="([^"]*)"/i);
      const widthM = m[1].match(/width="(\d+)"/i);
      const src = imgSrcM ? safeImgSrc(imgSrcM[1], ctx.repoFullName, ctx.defaultBranch) : null;
      if (src) {
        nodes.push(
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={key}
            src={src}
            alt={imgAltM ? imgAltM[1] : ''}
            width={widthM ? Number(widthM[1]) : undefined}
            className={widthM && Number(widthM[1]) <= 160 ? 'md-logo' : 'md-img'}
            loading="lazy"
          />,
        );
      }
    } else if (m[3]) {
      const level = Number(m[3]);
      const Tag = `h${Math.min(level + 1, 6)}`;
      nodes.push(
        <Tag key={key} className={`md-h md-h${level}`}>
          {m[4].replace(/<[^>]+>/g, '').trim()}
        </Tag>,
      );
    } else if (m[5] !== undefined) {
      nodes.push(
        <p key={key} className="md-p">
          {renderHtmlBlock(m[5], ctx, key)}
        </p>,
      );
    } else if (m[6] !== undefined) {
      nodes.push(<strong key={key}>{renderHtmlBlock(m[6], ctx, key)}</strong>);
    } else if (m[7]) {
      const href = safeHref(m[7], ctx.repoFullName, ctx.defaultBranch);
      nodes.push(
        <a key={key} href={href} target="_blank" rel="noopener noreferrer">
          {m[8].replace(/<[^>]+>/g, '').trim()}
        </a>,
      );
    }

    last = m.index + m[0].length;
  }

  const tail = cleaned.slice(last).replace(/<[^>]+>/g, '').trim();
  if (tail) nodes.push(<span key={`${keyPrefix}-tail`}>{tail}</span>);

  return nodes.length > 0 ? nodes : null;
}

export default function MarkdownRenderer({ content, repoFullName, defaultBranch = 'main' }) {
  const [showRaw, setShowRaw] = useState(false);

  if (!content) {
    return <p className="md-empty">No README found for this repository.</p>;
  }

  if (showRaw) {
    return (
      <div className="md-wrap">
        <div className="md-toolbar">
          <button
            type="button"
            className="interactive-tab"
            onClick={() => setShowRaw(false)}
          >
            Rendered Markdown
          </button>
          <button
            type="button"
            className="interactive-tab is-active"
            onClick={() => setShowRaw(true)}
          >
            Raw Source
          </button>
        </div>
        <div className="md-body">
          <pre className="md-pre">
            <code>{content}</code>
          </pre>
        </div>
      </div>
    );
  }

  const ctx = { repoFullName, defaultBranch };
  const lines = String(content).replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code blocks (including ```mermaid)
    const fence = trimmed.match(/^```(\w*)/);
    if (fence) {
      const lang = fence[1].toLowerCase();
      const buf = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing fence
      const codeText = buf.join('\n');
      if (lang === 'mermaid') {
        blocks.push(<MermaidDiagram key={`b-${blocks.length}`} chart={codeText} />);
      } else {
        blocks.push(
          <pre key={`b-${blocks.length}`} className="md-pre" data-lang={lang || undefined}>
            <code>{codeText}</code>
          </pre>,
        );
      }
      continue;
    }

    // Headings
    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const Tag = `h${Math.min(level + 1, 6)}`;
      blocks.push(
        <Tag key={`b-${blocks.length}`} className={`md-h md-h${level}`}>
          {renderInline(heading[2], ctx, `h-${blocks.length}`)}
        </Tag>,
      );
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={`b-${blocks.length}`} className="md-hr" />);
      i += 1;
      continue;
    }

    // GFM Table
    if (trimmed.includes('|') && i + 1 < lines.length && /^\|?[\s:-]+\|[\s|:-]+\|?$/.test(lines[i + 1].trim())) {
      const headers = parseTableRow(trimmed);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().includes('|')) {
        rows.push(parseTableRow(lines[i]));
        i += 1;
      }
      blocks.push(
        <div key={`b-${blocks.length}`} className="md-table-wrap">
          <table className="md-table">
            <thead>
              <tr>
                {headers.map((h, ci) => (
                  <th key={ci}>{renderInline(h, ctx, `th-${blocks.length}-${ci}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{renderInline(cell, ctx, `td-${blocks.length}-${ri}-${ci}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      blocks.push(
        <blockquote key={`b-${blocks.length}`} className="md-quote">
          {quoteLines.map((q, qi) => (
            <p key={qi}>{renderInline(q, ctx, `q-${blocks.length}-${qi}`)}</p>
          ))}
        </blockquote>,
      );
      continue;
    }

    // Lists (unordered / ordered / task lists)
    if (/^([-*+]|\d+\.)\s+/.test(trimmed)) {
      const isOrdered = /^\d+\.\s+/.test(trimmed);
      const ListTag = isOrdered ? 'ol' : 'ul';
      const items = [];
      while (i < lines.length && /^([-*+]|\d+\.)\s+/.test(lines[i].trim())) {
        const rawItem = lines[i].trim().replace(/^([-*+]|\d+\.)\s+/, '');
        const task = rawItem.match(/^\[( |x|X)\]\s+(.*)$/);
        if (task) {
          const checked = task[1].toLowerCase() === 'x';
          items.push(
            <li key={items.length} className="md-task-item">
              <span aria-hidden="true" className={`md-task-box${checked ? ' is-checked' : ''}`}>
                {checked ? '✓' : ''}
              </span>
              <span>{renderInline(task[2], ctx, `li-${blocks.length}-${items.length}`)}</span>
            </li>,
          );
        } else {
          items.push(
            <li key={items.length}>{renderInline(rawItem, ctx, `li-${blocks.length}-${items.length}`)}</li>,
          );
        }
        i += 1;
      }
      blocks.push(
        <ListTag key={`b-${blocks.length}`} className="md-list">
          {items}
        </ListTag>,
      );
      continue;
    }

    // Raw GitHub HTML blocks (<div align="center">, <p>, <h1>, <picture>, badges)
    if (/^<(div|p|h[1-6]|picture|img|center|a|br|hr|!--)/i.test(trimmed)) {
      const htmlBuf = [trimmed];
      i += 1;
      while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|```|>|[-*+]\s|\d+\.\s)/.test(lines[i].trim())) {
        htmlBuf.push(lines[i].trim());
        i += 1;
      }
      const rendered = renderHtmlBlock(htmlBuf.join(' '), ctx, `html-${blocks.length}`);
      if (rendered) {
        blocks.push(
          <div key={`b-${blocks.length}`} className="md-html-block">
            {rendered}
          </div>,
        );
      }
      continue;
    }

    // Paragraph
    const para = [trimmed];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6}\s|```|>|[-*+]\s|\d+\.\s|-{3,}|\*{3,})/.test(lines[i].trim()) &&
      !(lines[i].trim().includes('|') && i + 1 < lines.length && /^\|?[\s:-]+\|/.test(lines[i + 1].trim()))
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p key={`b-${blocks.length}`} className="md-p">
        {renderInline(para.join(' '), ctx, `p-${blocks.length}`)}
      </p>,
    );
  }

  return (
    <div className="md-wrap">
      <div className="md-toolbar">
        <button
          type="button"
          className="interactive-tab is-active"
          onClick={() => setShowRaw(false)}
        >
          Rendered Markdown
        </button>
        <button
          type="button"
          className="interactive-tab"
          onClick={() => setShowRaw(true)}
        >
          Raw Source
        </button>
      </div>
      <article className="md-body">{blocks}</article>
    </div>
  );
}
