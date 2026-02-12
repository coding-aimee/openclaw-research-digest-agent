#!/usr/bin/env node
// Simple RSS/Atom reader (no external deps)
const https = require('https');
const http = require('http');
const { URL } = require('url');

const feedUrl = process.argv[2];
const limit = parseInt(process.argv[3] || '5', 10);
if (!feedUrl) {
  console.error('Usage: node rss-reader.js <feed-url> [limit]');
  process.exit(1);
}

function fetch(url) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const lib = u.protocol === 'https:' ? https : http;
    lib.get(u, res => {
      let data = '';
      res.on('data', chunk => (data += chunk));
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function extractItems(xml) {
  const items = [];
  const itemRegex = /<item[\s\S]*?<\/item>/g;
  const entryRegex = /<entry[\s\S]*?<\/entry>/g;
  const blocks = xml.match(itemRegex) || xml.match(entryRegex) || [];

  const titleRegex = /<title[^>]*>([\s\S]*?)<\/title>/i;
  const linkRegex = /<link[^>]*>([\s\S]*?)<\/link>/i;
  const hrefRegex = /<link[^>]*href=["']([^"']+)["'][^>]*\/>/i;

  for (const b of blocks) {
    const titleMatch = b.match(titleRegex);
    let linkMatch = b.match(linkRegex);
    if (!linkMatch) linkMatch = b.match(hrefRegex);
    const title = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : 'Untitled';
    let link = linkMatch ? linkMatch[1].trim() : '';
    link = link.replace(/<!\[CDATA\[|\]\]>/g, '').trim();
    items.push({ title, link });
  }
  return items;
}

(async () => {
  try {
    const xml = await fetch(feedUrl);
    const items = extractItems(xml).slice(0, limit);
    for (const it of items) {
      console.log(`- ${it.title} — ${it.link}`);
    }
  } catch (e) {
    console.error('Failed to fetch feed:', e.message);
    process.exit(1);
  }
})();
