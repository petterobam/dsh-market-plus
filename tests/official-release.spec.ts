import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  OFFICIAL_MARKET_OSS_BASE,
  officialMarketManifestUrl,
  parseOfficialMarketRelease,
  readOfficialMarketRelease,
} from '../src/official-release.ts'
import { officialMarketUpdateStatus } from '../src/updates.ts'

const release = {
  schemaVersion: 1,
  id: 'market-plus',
  packageName: 'dsh-market-plus',
  version: '0.1.4',
  archiveUrl: `${OFFICIAL_MARKET_OSS_BASE}/0.1.4.zip`,
  checksumSha256: 'a'.repeat(64),
  publishedAt: '2026-12-01T00:00:00.000Z',
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('official dsh-market-plus release descriptor', () => {
  it('accepts only the canonical package, version and OSS artifact path', () => {
    expect(parseOfficialMarketRelease(release)).toEqual({
      version: '0.1.4',
      archiveUrl: `${OFFICIAL_MARKET_OSS_BASE}/0.1.4.zip`,
      tarballUrl: `${OFFICIAL_MARKET_OSS_BASE}/0.1.4.tgz`,
      checksumSha256: 'a'.repeat(64),
      publishedAt: '2026-12-01T00:00:00.000Z',
    })
    expect(parseOfficialMarketRelease({ ...release, packageName: 'dsh-market' })).toBeNull()
    expect(parseOfficialMarketRelease({ ...release, archiveUrl: 'https://example.test/dsh-market-plus-0.1.4.zip' })).toBeNull()
    expect(parseOfficialMarketRelease({ ...release, version: 'latest' })).toBeNull()
  })

  it('reads the marketplace manifest and compares against its version, not npm latest', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: unknown) => {
      expect(String(url)).toBe(officialMarketManifestUrl)
      return new Response(JSON.stringify(release), { status: 200, headers: { 'content-type': 'application/json' } })
    }))

    await expect(readOfficialMarketRelease()).resolves.toMatchObject({ version: '0.1.4' })
    await expect(officialMarketUpdateStatus('0.1.3')).resolves.toMatchObject({
      kind: 'official', current: '0.1.3', latest: '0.1.4', updateAvailable: true,
    })
  })

  it('reports an unavailable check instead of claiming the installed build is current', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('unavailable', { status: 503 })))
    await expect(officialMarketUpdateStatus('0.1.3')).resolves.toMatchObject({
      kind: 'official', current: '0.1.3', latest: null,
      updateAvailable: false, checkFailed: true, checkError: 'unavailable',
    })
  })
})
