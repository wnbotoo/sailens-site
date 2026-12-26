import { appSource, latestRelease, platformSource } from '../src/site.ts';

const manifestUrl = `${latestRelease}/download/release-manifest.json`;

async function resolveDocument(language) {
  const response = await fetch(manifestUrl, {
    redirect: 'follow',
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) return latestRelease;

  const { applicationId, channel, source } = await response.json();
  const commit = source?.platformCommit;
  if (
    applicationId !== 'com.sailens' ||
    channel !== 'github' ||
    `https://github.com/${source?.repository}` !== appSource ||
    `https://github.com/${source?.platformRepository}` !== platformSource ||
    typeof commit !== 'string' ||
    !/^[a-f0-9]{40}$/.test(commit)
  ) {
    return latestRelease;
  }

  const suffix = language === 'zh' ? '.zh-CN' : '';
  return `${platformSource}/blob/${commit}/docs/guidance-operating-envelope${suffix}.md`;
}

export async function onRequest({ request }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  const language = new URL(request.url).searchParams.get('lang');
  // Release notes remain reachable when GitHub cannot serve the manifest.
  const location = await resolveDocument(language).catch(() => latestRelease);
  return new Response(null, {
    status: 302,
    headers: { Location: location, 'Cache-Control': 'no-store' },
  });
}
