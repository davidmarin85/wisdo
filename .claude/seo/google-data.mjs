#!/usr/bin/env node
// Read-only access to Search Console and Google Analytics for the SEO agents.
//
// Uses a Google service account whose JSON key is in the GOOGLE_SEO_KEY
// environment variable (plain JSON or base64). The key is never printed, and
// this repo is public: never commit it. Only read-only scopes are requested.
//
// Run from the repo root (the variable makes Node use the cloud session proxy):
//   export NODE_USE_ENV_PROXY=1
//   node .claude/seo/google-data.mjs check [ga4PropertyId]
//   node .claude/seo/google-data.mjs gsc '<searchAnalytics.query body>'
//   node .claude/seo/google-data.mjs inspect <url> [url...]
//   node .claude/seo/google-data.mjs ga4 <propertyId> '<runReport body>'
//   node .claude/seo/google-data.mjs ga4-fields <propertyId> <text to search>
//
// The GA4 property id is in the private state file, ESTADO.md.
import { createSign } from 'node:crypto';

const SITE = 'https://www.wisdo.io/';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const SCOPES = [
  'https://www.googleapis.com/auth/webmasters.readonly',
  'https://www.googleapis.com/auth/analytics.readonly',
].join(' ');

const USAGE = `Usage:
  check [ga4PropertyId]
  gsc '<json body>'
  inspect <url> [url...]
  ga4 <propertyId> '<json body>'
  ga4-fields <propertyId> <text>`;

/** Error with a message that is safe and useful to show. */
class UserError extends Error {}

function readKey() {
  const raw = process.env.GOOGLE_SEO_KEY?.trim();
  if (!raw) {
    throw new UserError('GOOGLE_SEO_KEY is not set in this session. Use the Pipeboard tools and say so in the report.');
  }
  for (const text of [raw, Buffer.from(raw, 'base64').toString('utf8')]) {
    try {
      const key = JSON.parse(text);
      if (key.client_email && key.private_key) return key;
    } catch {
      // Try the next format. The parser message could quote the key: drop it.
    }
  }
  throw new UserError('GOOGLE_SEO_KEY is set but is not a valid service account key. Saving the JSON file as base64 avoids quoting problems.');
}

const base64url = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');

async function getToken() {
  const key = readKey();
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${base64url({ alg: 'RS256', typ: 'JWT' })}.${base64url({
    iss: key.client_email, scope: SCOPES, aud: TOKEN_URL, iat: now, exp: now + 3600,
  })}`;
  let signature;
  try {
    signature = createSign('RSA-SHA256').update(unsigned).sign(key.private_key, 'base64url');
  } catch {
    throw new UserError('The private key inside GOOGLE_SEO_KEY cannot be read. Save the JSON file again, as base64.');
  }
  const data = await request(TOKEN_URL, {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
  });
  return data.access_token;
}

async function request(url, init) {
  const response = await fetch(url, init);
  const text = await response.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new UserError(`${new URL(url).host} answered ${response.status} without JSON.`);
  }
  if (!response.ok) {
    const reason = data.error_description ?? data.error?.message ?? data.error ?? 'unknown error';
    throw new UserError(`${new URL(url).host} answered ${response.status}: ${reason}`);
  }
  return data;
}

function call(token, url, body) {
  return request(url, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
}

function parseBody(text) {
  try {
    return JSON.parse(text);
  } catch {
    throw new UserError(`The request body is not valid JSON.\n${USAGE}`);
  }
}

function propertyId(value) {
  if (!/^\d+$/.test(value ?? '')) throw new UserError(`The GA4 property id must be a number.\n${USAGE}`);
  return value;
}

const gscUrl = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}`;
const ga4Url = (id, method) => `https://analyticsdata.googleapis.com/v1beta/properties/${id}${method}`;

const commands = {
  async check([id]) {
    if (id !== undefined) propertyId(id);
    const token = await getToken();
    const site = await call(token, gscUrl);
    const result = { searchConsole: `${site.siteUrl} (${site.permissionLevel})` };
    if (id) {
      await call(token, ga4Url(id, ':runReport'), {
        dateRanges: [{ startDate: '7daysAgo', endDate: 'yesterday' }],
        metrics: [{ name: 'sessions' }],
      });
      result.analytics = `property ${id} can be read`;
    }
    return result;
  },
  async gsc([body]) {
    const query = parseBody(body);
    return call(await getToken(), `${gscUrl}/searchAnalytics/query`, query);
  },
  async inspect(urls) {
    if (!urls.length || !urls.every((url) => url.startsWith(SITE))) {
      throw new UserError(`Every URL must start with ${SITE}\n${USAGE}`);
    }
    const token = await getToken();
    const results = [];
    for (const url of urls) {
      const { inspectionResult } = await call(token, 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
        inspectionUrl: url, siteUrl: SITE,
      });
      results.push({ url, ...inspectionResult.indexStatusResult });
    }
    return results;
  },
  async ga4([id, body]) {
    propertyId(id);
    const report = parseBody(body);
    return call(await getToken(), ga4Url(id, ':runReport'), report);
  },
  async 'ga4-fields'([id, search = '']) {
    propertyId(id);
    const { dimensions = [], metrics = [] } = await call(await getToken(), ga4Url(id, '/metadata'));
    const text = search.toLowerCase();
    const matching = (fields) => fields
      .filter((f) => `${f.apiName} ${f.uiName}`.toLowerCase().includes(text))
      .map((f) => `${f.apiName}: ${f.uiName}`);
    return { dimensions: matching(dimensions), metrics: matching(metrics) };
  },
};

const [name, ...args] = process.argv.slice(2);
try {
  if (!Object.hasOwn(commands, name ?? '')) throw new UserError(USAGE);
  console.log(JSON.stringify(await commands[name](args), null, 2));
} catch (error) {
  // Network errors carry the cause apart; other messages never include the key.
  const cause = error.cause?.code ?? error.cause?.message;
  console.error(error instanceof UserError ? error.message : `Request failed: ${error.message}${cause ? ` (${cause})` : ''}`);
  process.exitCode = 1;
}
