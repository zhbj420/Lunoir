// Persisted user settings + per-file playback positions, stored as JSON under
// the app's userData dir. Kept small and synchronous — reads are cached.
import { app } from 'electron'
import { join } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'
import type { Settings, MediaKind, Channel, RecentEntry, FavEntry } from '../preload/index'

export type { Settings, MediaKind, Channel, RecentEntry, FavEntry }

const DEFAULTS: Settings = {
  uiLanguage: 'system', // follow the OS locale until the user picks one
  scanFolderIntoPlaylist: false,
  resumePlayback: true,
  resumePlaylistItem: true,
  keepPitch: true,
  audioLang: '',
  subLang: '',
  subsDefaultOn: true,
  autoLoadSubs: true,
  subCodepage: 'auto',
  audioPassthrough: false,
  passthroughCodecs: 'ac3,eac3,truehd,dts,dts-hd',
  oscHideDelay: 5, // seconds the OSC lingers after activity before auto-hiding
  // 'floating' keeps the IINA-style pill over the picture. 'docked' puts a full-width
  // bar at the window's bottom edge and — windowed — reserves the strip from the video
  // so the controls never cover it, and never auto-hide.
  oscStyle: 'floating',
  oscBlur: true,
  seekPreview: true, // hover the seek bar for a frame thumbnail (local files)
  frostStrength: 50, // 0..100, higher = more see-through; 50 ≈ the default alpha 0.40
  subHdrPeak: 120, // dimmer than mpv's ~SDR-white default so HDR subs aren't harsh
  hwdec: 'auto',
  // Picture enhancement (compression-artefact cleanup + reconstruction for low-quality
  // TV/IPTV). `enhance` is the master switch — off = nothing applies, so a clean Blu-ray is
  // untouched; the values below are the remembered config that kicks in when it's on.
  // deblock + sharpen clean up compression; artcnn (luma) + cfl (chroma) reconstruct detail.
  enhance: false,
  deblock: 3, // uspp quality (2/3/4); a decode-side CPU vf, so it forces hwdec=auto-copy
  nr: 0, // hqdn3d spatial denoise (0 off / 1 low / 2 high); CPU vf like deblock; temporal off (no motion ghosting)
  sharpen: 0.2, // unsharp luma_amount (0..2); a light default; a decode-side CPU vf, shares deblock's auto-copy
  artcnn: false, // ArtCNN luma 2x reconstruction (render-side); when on, scale drops ewa
  cfl: false, // CfL chroma-from-luma reconstruction (render-side); doesn't affect scale
  // OFF by default, matching mpv's own default. 'auto' was tried and reverted: on real
  // IPTV it made the picture judder badly. Deinterlacing is only as good as the
  // deinterlacer and the metadata, and both are unreliable here — with hwdec on, mpv
  // hands the job to the GPU's video processor, which on some drivers is plain "bob"
  // (each field stretched to full height, so the image bounces), and IPTV streams
  // mislabel their scan type often enough that auto ends up "fixing" progressive video.
  // Combing is a real defect, but a shaking picture is a worse one — so this stays
  // opt-in: turn it on for a channel that visibly combs, which is the only signal we
  // can trust (an i/p badge was tried and removed — see the note in main/index.ts).
  deinterlace: 'no',
  streamQuality: 'best',
  useCookies: false,
  cookiesBrowser: 'edge',
  subFont: 'Microsoft YaHei',
  subFontSize: 38,
  subSpacing: 0,
  subBold: false,
  subOutline: 3,
  subBackground: false,
  subBackgroundOpacity: 65,
  subMarginY: 34,
  timeFormat: 'time',
  timecodeOverlay: false,
  screenshotSubs: true,
  screenshotFormat: 'png',
  screenshotDir: '',
  recordingDir: '', // where stream recordings go ('' = Videos/Lunoir default)
  // hide the title strip in windowed mode — the picture runs to the top edge, and the
  // bar slides back in when the cursor reaches it (otherwise there'd be no way left to
  // move or close the window)
  hideTitleBar: false,
  rememberWindow: true,
  rememberVolume: true,
  checkForUpdates: true, // silently check GitHub for a newer release at launch (Home button)
  experimentalTimeline: false, // "watch as one" (EDL merge) — opt-in; gates the playlist toggle
  pinOscInTrim: true, // keep the on-screen controls (the in/out handles) visible while trimming
  volume: 100,
  windowBounds: null
}

let cache: Settings | null = null
const settingsFile = (): string => join(app.getPath('userData'), 'settings.json')

export function getSettings(): Settings {
  if (!cache) {
    try {
      cache = { ...DEFAULTS, ...JSON.parse(readFileSync(settingsFile(), 'utf8')) }
    } catch {
      cache = { ...DEFAULTS }
    }
  }
  return cache!
}

export function setSetting<K extends keyof Settings>(key: K, value: Settings[K]): void {
  const s = getSettings()
  s[key] = value
  try {
    writeFileSync(settingsFile(), JSON.stringify(s, null, 2))
  } catch {
    /* ignore write errors (e.g. read-only profile) */
  }
}

// ---- per-file resume positions (kept in a separate file; can grow) ----
type Positions = Record<string, number>
let posCache: Positions | null = null
const posFile = (): string => join(app.getPath('userData'), 'positions.json')

function positions(): Positions {
  if (posCache) return posCache
  try {
    posCache = JSON.parse(readFileSync(posFile(), 'utf8'))
  } catch {
    posCache = {}
  }
  return posCache!
}

function writePositions(): void {
  try {
    writeFileSync(posFile(), JSON.stringify(positions()))
  } catch {
    /* ignore */
  }
}

export function getPosition(path: string): number | undefined {
  return positions()[path]
}

export function savePosition(path: string, seconds: number): void {
  positions()[path] = seconds
  writePositions()
}

export function clearPosition(path: string): void {
  delete positions()[path]
  writePositions()
}

// ---- per-file selected audio track ----
// Kept apart from resume positions: reaching the end clears a position, but must
// not forget which embedded/external track the viewer chose for that file.
export type AudioSelection =
  | { type: 'embedded'; id: number }
  | { type: 'external'; path: string }

type AudioSelections = Record<string, AudioSelection & { externalPaths?: string[] }>
let audioCache: AudioSelections | null = null
const audioFile = (): string => join(app.getPath('userData'), 'audio-selections.json')

function audioSelections(): AudioSelections {
  if (audioCache) return audioCache
  try {
    const parsed = JSON.parse(readFileSync(audioFile(), 'utf8')) as Record<string, unknown>
    audioCache = Object.fromEntries(
      Object.entries(parsed).filter((entry): entry is [string, AudioSelection] => {
        const value = entry[1]
        if (!value || typeof value !== 'object') return false
        const selection = value as Record<string, unknown>
        return (
          (selection.type === 'embedded' && Number.isInteger(selection.id) && Number(selection.id) > 0) ||
          (selection.type === 'external' && typeof selection.path === 'string' && !!selection.path)
        )
      })
    )
  } catch {
    audioCache = {}
  }
  return audioCache!
}

export function getAudioSelection(path: string): AudioSelection | undefined {
  return audioSelections()[path]
}

export function getAudioFiles(path: string): string[] {
  const audio = audioSelections()[path]
  const files = Array.isArray(audio?.externalPaths)
    ? audio.externalPaths.filter(p => typeof p === 'string' && !!p)
    : []
  // Older records only stored the selected file. Keep it when switching to an
  // embedded track, even before that record has been written in the new format.
  if (audio?.type === 'external') files.push(audio.path)
  return [...new Set(files)]
}

export function saveAudioSelection(path: string, selection: AudioSelection): void {
  // Attached files belong to the video, independently of which track is selected.
  const externalPaths = getAudioFiles(path)
  if (selection.type === 'external') externalPaths.push(selection.path)
  audioSelections()[path] = { ...selection, externalPaths: [...new Set(externalPaths)] }
  try {
    writeFileSync(audioFile(), JSON.stringify(audioSelections()))
  } catch {
    /* ignore */
  }
}

// ---- per-file selected subtitle track ----
// Like audio, the choice survives finishing a video. No entry means mpv's usual
// automatic selection; 'none' means the viewer explicitly turned subtitles off.
export type SubtitleSelection =
  | { type: 'none' }
  | { type: 'embedded'; id: number }
  | { type: 'external'; path: string }

type SubtitleSelections = Record<string, SubtitleSelection & { externalPaths?: string[] }>
let subCache: SubtitleSelections | null = null
const subFile = (): string => join(app.getPath('userData'), 'subtitle-selections.json')

function subtitleSelections(): SubtitleSelections {
  if (subCache) return subCache
  try {
    const parsed = JSON.parse(readFileSync(subFile(), 'utf8')) as Record<string, unknown>
    subCache = Object.fromEntries(
      Object.entries(parsed).filter((entry): entry is [string, SubtitleSelection] => {
        const value = entry[1]
        if (!value || typeof value !== 'object') return false
        const selection = value as Record<string, unknown>
        return (
          selection.type === 'none' ||
          (selection.type === 'embedded' && Number.isInteger(selection.id) && Number(selection.id) > 0) ||
          (selection.type === 'external' && typeof selection.path === 'string' && !!selection.path)
        )
      })
    )
  } catch {
    subCache = {}
  }
  return subCache!
}

export function getSubtitleSelection(path: string): SubtitleSelection | undefined {
  return subtitleSelections()[path]
}

export function getSubtitleFiles(path: string): string[] {
  const sub = subtitleSelections()[path]
  const files = Array.isArray(sub?.externalPaths)
    ? sub.externalPaths.filter(p => typeof p === 'string' && !!p)
    : []
  // Older records only stored the selected file. Keep it when switching to None
  // or an embedded track, even before that record has been written in the new format.
  if (sub?.type === 'external') files.push(sub.path)
  return [...new Set(files)]
}

export function saveSubtitleSelection(path: string, selection: SubtitleSelection): void {
  // Attached files belong to the video, independently of which track is selected.
  const externalPaths = getSubtitleFiles(path)
  if (selection.type === 'external') externalPaths.push(selection.path)
  subtitleSelections()[path] = { ...selection, externalPaths: [...new Set(externalPaths)] }
  try {
    writeFileSync(subFile(), JSON.stringify(subtitleSelections()))
  } catch {
    /* ignore */
  }
}

// ---- per-playlist "last item" (which video in a playlist you got to) ----
// Keyed by a stable playlist id (e.g. local path or YouTube's list=…), value = the item.
// Combined with the per-file positions above, reopening a playlist resumes both
// the right video and the right time.
type PlaylistItems = Record<string, string>
let plCache: PlaylistItems | null = null
const plFile = (): string => join(app.getPath('userData'), 'playlist-progress.json')

function playlistItems(): PlaylistItems {
  if (plCache) return plCache
  try {
    plCache = JSON.parse(readFileSync(plFile(), 'utf8'))
  } catch {
    plCache = {}
  }
  return plCache!
}

export function getPlaylistItem(key: string): string | undefined {
  return playlistItems()[key]
}

export function savePlaylistItem(key: string, item: string): void {
  if (playlistItems()[key] === item) return // no-op: avoid needless writes on re-play
  playlistItems()[key] = item
  try {
    writeFileSync(plFile(), JSON.stringify(playlistItems()))
  } catch {
    /* ignore */
  }
}

// ---- recently played (auto) + favourites (manual) ----
// Both back the 「收藏」overlay. A recent is written on every open; a favourite
// is a deliberate keep. Entry types live in preload (the IPC contract).
const RECENTS_CAP = 20
let recCache: RecentEntry[] | null = null
const recFile = (): string => join(app.getPath('userData'), 'recents.json')

function recents(): RecentEntry[] {
  if (recCache) return recCache
  try {
    const parsed = JSON.parse(readFileSync(recFile(), 'utf8'))
    recCache = Array.isArray(parsed) ? parsed : []
  } catch {
    recCache = []
  }
  return recCache!
}

function writeRecents(): void {
  try {
    writeFileSync(recFile(), JSON.stringify(recents()))
  } catch {
    /* ignore */
  }
}

export function getRecents(): RecentEntry[] {
  return recents()
}

/** Record (or bump to the top) a played item; caps the list, newest first. */
export function addRecent(target: string, name: string, kind: MediaKind): void {
  const list = recents().filter(e => e.target !== target)
  list.unshift({ target, name, kind, at: Date.now() })
  recCache = list.slice(0, RECENTS_CAP)
  writeRecents()
}

/** Refine a recent's display name once the real title is known (URLs mostly). */
export function updateRecentName(target: string, name: string): void {
  const e = recents().find(x => x.target === target)
  if (!e || !name || e.name === name) return
  e.name = name
  writeRecents()
}

export function removeRecent(target: string): void {
  recCache = recents().filter(e => e.target !== target)
  writeRecents()
}

export function clearRecents(): void {
  recCache = []
  writeRecents()
}

let favCache: FavEntry[] | null = null
const favFile = (): string => join(app.getPath('userData'), 'favourites.json')

function favourites(): FavEntry[] {
  if (favCache) return favCache
  try {
    const parsed = JSON.parse(readFileSync(favFile(), 'utf8'))
    favCache = Array.isArray(parsed) ? parsed : []
  } catch {
    favCache = []
  }
  return favCache!
}

function writeFavourites(): void {
  try {
    writeFileSync(favFile(), JSON.stringify(favourites(), null, 2))
  } catch {
    /* ignore */
  }
}

export function getFavourites(): FavEntry[] {
  return favourites()
}

export function isFavourite(target: string): boolean {
  return favourites().some(e => e.target === target)
}

/** Add a favourite (no-op if already saved), newest first. */
export function addFavourite(entry: FavEntry): void {
  if (isFavourite(entry.target)) return
  favourites().unshift(entry)
  writeFavourites()
}

export function removeFavourite(target: string): void {
  favCache = favourites().filter(e => e.target !== target)
  writeFavourites()
}

/** Give a saved item a custom display name (the auto-derived one is often ugly). */
export function renameFavourite(target: string, name: string): void {
  const e = favourites().find(x => x.target === target)
  const n = name.trim()
  if (!e || !n || e.name === n) return
  e.name = n
  writeFavourites()
}

/** Refresh a favourited list's channel snapshot (re-fetched from its source on open). */
export function updateFavouriteChannels(target: string, channels: Channel[]): void {
  const e = favourites().find(x => x.target === target)
  if (!e || e.kind !== 'list') return
  e.channels = channels
  writeFavourites()
}

/** Drop one channel from a favourited list's snapshot (delete a dead source). */
export function removeFavouriteChannel(listTarget: string, channelUrl: string): void {
  const e = favourites().find(x => x.target === listTarget)
  if (!e || !e.channels) return
  e.channels = e.channels.filter(c => c.url !== channelUrl)
  writeFavourites()
}

/** Drop one item from a saved playlist's snapshot. */
export function removeFavouriteItem(playlistTarget: string, path: string): void {
  const e = favourites().find(x => x.target === playlistTarget)
  if (!e || !e.items) return
  e.items = e.items.filter(i => i.path !== path)
  writeFavourites()
}
