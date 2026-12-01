#!/usr/bin/env node
/*
 * Copyright (c) 2026 JBAConsult - Architekturberatung Johannes Bayer-Albert
 * All rights reserved. Copying, reproduction, distribution or any other
 * use of this file, in whole or in part, without the prior written
 * permission of the copyright holder is prohibited.
 */
// Writes tokens/tokens.json from tokens/tokens.css: the same values as data, one entry per rule block
// (selector, enclosing media query, custom properties in source order). A product reads it to check its
// contrast pairs against the real values instead of a copy. `--check` fails when the JSON is out of date.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const cssPath = fileURLToPath(new URL('tokens/tokens.css', root));
const jsonPath = fileURLToPath(new URL('tokens/tokens.json', root));

export function parse(css) {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const blocks = [];
  const stack = [];
  let buf = '';
  for (const ch of src) {
    if (ch === '{') {
      const head = buf.trim().replace(/\s+/g, ' ');
      stack.push({ head, tokens: {} });
      buf = '';
    } else if (ch === '}') {
      const top = stack.pop();
      for (const decl of buf.split(';')) {
        const m = decl.match(/^\s*(--[\w-]+)\s*:\s*([\s\S]+?)\s*$/);
        if (m) top.tokens[m[1]] = m[2].replace(/\s+/g, ' ');
      }
      buf = '';
      if (!top.head.startsWith('@') && Object.keys(top.tokens).length) {
        const media = stack.filter(s => s.head.startsWith('@media')).map(s => s.head.slice(7).trim()).join(' and ') || null;
        blocks.push({ selector: top.head, media, tokens: top.tokens });
      }
    } else {
      buf += ch;
      if (ch === ';' && stack.length && !stack[stack.length - 1].head.startsWith('@')) {
        const m = buf.match(/^\s*(--[\w-]+)\s*:\s*([\s\S]+?)\s*;$/);
        if (m) stack[stack.length - 1].tokens[m[1]] = m[2].replace(/\s+/g, ' ');
        buf = '';
      }
    }
  }
  return blocks;
}

const json = JSON.stringify({ source: 'tokens/tokens.css', blocks: parse(readFileSync(cssPath, 'utf8')) }, null, 2) + '\n';
if (process.argv.includes('--check')) {
  let current = '';
  try { current = readFileSync(jsonPath, 'utf8'); } catch { /* missing counts as stale */ }
  if (current !== json) { console.error('tokens/tokens.json is out of date: run npm run tokens'); process.exit(1); }
  console.log('tokens/tokens.json is current');
} else {
  writeFileSync(jsonPath, json);
  console.log('wrote tokens/tokens.json');
}
