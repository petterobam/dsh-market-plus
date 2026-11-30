/**
 * The official 有风 Buddy release descriptor for dsh-market-plus.
 *
 * dsh-market-plus is distributed from the Buddy OSS plugin catalog, not from
 * npm. Asking npm for its `latest` tag answers an old 0.1.1 release and makes
 * a current 0.1.3 install look current for the wrong reason. The catalog's
 * manifest is the release authority: it names the exact version, archive and
 * checksum the marketplace published.
 *
 * Reads stay network-only here. Caching belongs to the caller because the
 * update monitor already owns the refresh window and invalidation rules for
 * every other plugin source.
 */

import { marketFetch } from './net.ts'
import { isExactReleaseVersion } from './release-candidates.ts'

export const OFFICIAL_MARKET_PACKAGE = 'dsh-market-plus'
export const OFFICIAL_MARKET_OSS_BASE = 'https://aigc-oss.huacemedia.com/upload/wind-chat/plugins/dsh-market-plus'
const OFFICIAL_MARKET_ORIGIN = 'https://aigc-oss.huacemedia.com'
const OFFICIAL_MARKET_MANIFEST_URL = `${OFFICIAL_MARKET_OSS_BASE}/manifest.json`
const MAX_MANIFEST_BYTES = 256 * 1024
const MANIFEST_TIMEOUT_MS = 10_000

export interface OfficialMarketRelease {
  version: string
  /** Published ZIP; the catalog's canonical archive. */
  archiveUrl: string
  /** The installable tgz published beside the ZIP. */
  tarballUrl: string
  checksumSha256: string | null
  publishedAt: string | null
}

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null
}

function text(value: unknown): string | null {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : null
}

/** Keep update targets on the exact official package/version path. */
function officialArtifactUrl(value: unknown, version: string, extension: 'zip' | 'tgz'): string | null {
  const raw = text(value)
  if (raw === null) return null
  try {
    const url = new URL(raw)
    const expectedPath = `/upload/wind-chat/plugins/${OFFICIAL_MARKET_PACKAGE}/${version}.${extension}`
    if (url.origin !== OFFICIAL_MARKET_ORIGIN || url.pathname !== expectedPath
      || url.username !== '' || url.password !== '' || url.search !== '' || url.hash !== '') return null
    return url.href
  } catch {
    return null
  }
}

/** Parse one descriptor without trusting any field it does not need. */
export function parseOfficialMarketRelease(value: unknown): OfficialMarketRelease | null {
  const root = record(value)
  if (root === null || root.schemaVersion !== 1 || root.packageName !== OFFICIAL_MARKET_PACKAGE) return null
  const version = text(root.version)
  if (version === null || !isExactReleaseVersion(version) || !/^\d+\.\d+\.\d+$/.test(version)) return null
  const archiveUrl = officialArtifactUrl(root.archiveUrl, version, 'zip')
  if (archiveUrl === null) return null
  const checksum = text(root.checksumSha256)
  if (checksum !== null && !/^[0-9a-f]{64}$/i.test(checksum)) return null
  const publishedAt = text(root.publishedAt)
  const tarballUrl = `${OFFICIAL_MARKET_OSS_BASE}/${version}.tgz`
  return {
    version,
    archiveUrl,
    tarballUrl,
    checksumSha256: checksum?.toLowerCase() ?? null,
    publishedAt: publishedAt !== null && Number.isFinite(Date.parse(publishedAt)) ? publishedAt : null,
  }
}

/** Read the official stable release descriptor. A failure is surfaced to the caller. */
export async function readOfficialMarketRelease(): Promise<OfficialMarketRelease> {
  const response = await marketFetch(OFFICIAL_MARKET_MANIFEST_URL, {
    headers: { accept: 'application/json', 'user-agent': 'dsh-market-plus' },
    signal: AbortSignal.timeout(MANIFEST_TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`official market manifest answered HTTP ${String(response.status)}`)
  const declared = Number(response.headers.get('content-length'))
  if (Number.isFinite(declared) && declared > MAX_MANIFEST_BYTES) throw new Error('official market manifest is too large')
  const body = await response.text()
  if (Buffer.byteLength(body, 'utf8') > MAX_MANIFEST_BYTES) throw new Error('official market manifest is too large')
  let parsed: unknown
  try {
    parsed = JSON.parse(body) as unknown
  } catch {
    throw new Error('official market manifest is not valid JSON')
  }
  const release = parseOfficialMarketRelease(parsed)
  if (release === null) throw new Error('official market manifest does not describe dsh-market-plus')
  return release
}

/** Test seam for deterministic manifest fixtures. */
export const officialMarketManifestUrl = OFFICIAL_MARKET_MANIFEST_URL
