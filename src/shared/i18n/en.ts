// English UI strings — the source of truth AND the fallback for every other
// locale. Adding a key here is what makes it translatable; `Key` below is
// derived from this object, so a typo at a call site is a compile error.
//
// Not in here on purpose: the brand name (Lunoir), format/codec names (HDR10,
// Dolby Atmos, DTS:X, PGS, SubRip…), channel layouts and font family names.
// Those read the same in every language and translating them would be wrong.
export const en = {
  // ---- window controls ----
  'win.minimize': 'Minimize',
  'win.maximize': 'Maximize',
  'win.close': 'Close',

  // ---- empty state (no media loaded) ----
  'empty.tagline': 'Drop a video anywhere to play',
  'empty.urlPlaceholder': 'Paste a video or stream URL…',
  'osc.audioUnknown': 'Unknown',
  'osc.audioUnsupported': 'This audio format can’t be decoded — video only',
  'url.advanced': 'Advanced',
  'url.userAgent': 'User-Agent (only if this source needs one)',
  'empty.urlPlay': 'Play',
  'empty.openFile': 'Open File',
  'empty.hint': 'Double-click for a folder · Right-click anywhere for a URL',
  'empty.urlBack': 'Right-click anywhere to go back to Open File',

  // ---- OSC ----
  // Mute/unmute and play/pause are separate keys, not one "Play/Pause" label:
  // the button already swaps its icon with state, so the tooltip should follow.
  'osc.mute': 'Mute',
  'osc.unmute': 'Unmute',
  'osc.play': 'Play',
  'osc.pause': 'Pause',
  'osc.back': 'Back {n}s',
  'osc.forward': 'Forward {n}s',
  // opens the right panel, which is three tabs (Audio & Sub / Playlist /
  // Chapters) and lands on Audio & Sub — so "Playlist" alone undersells it
  'osc.panel': 'Tracks & playlist',
  'osc.timeFormat': 'Click to cycle: time · timecode · frame',
  'osc.library': 'Saved & recent',

  // ---- shared across surfaces ----
  'common.settings': 'Settings',
  'common.collapse': 'Collapse panel',
  'common.close': 'Close',
  'common.default': 'Default',
  'common.restoreDefault': 'Restore default',

  // ---- 收藏 (library) overlay: saved lists/files/URLs + recently played ----
  'lib.favourites': 'Saved',
  'lib.recent': 'Recent',
  'lib.emptyRecent': 'Nothing played yet.',
  'lib.emptyFav': 'Nothing saved yet. Right-click while playing to save it here.',
  'lib.addFav': 'Save',
  'lib.remove': 'Remove',
  'lib.rename': 'Rename',
  'lib.back': 'Back',
  'lib.emptyList': 'This list is empty',
  'lib.playlists': 'Playlists',
  'lib.live': 'Live',
  'lib.emptyPlaylists': 'No saved playlists yet. Save one from the playlist panel.',
  'lib.emptyLive': 'No saved live sources yet.',
  'lib.clearRecents': 'Clear',
  'lib.clearConfirm': 'Clear all?',

  // ---- settings panel ----
  // Register: plain, complete sentences. State what the setting does and what it
  // costs. No jokes, no winking asides, no "your call".
  'set.sec.interface': 'Interface',
  'set.sec.appearance': 'Appearance',
  'set.sec.playlist': 'Playlist',
  'set.sec.audio': 'Audio',
  'set.sec.subtitles': 'Subtitles',
  'set.tab.playback': 'Playback',
  'set.tab.subs': 'Subtitles',
  'set.tab.interface': 'Interface',
  'set.tab.general': 'General',
  'set.sec.subAppearance': 'Subtitle appearance',
  'set.sec.video': 'Video',
  'set.sec.enhance': 'Enhancement',
  'set.enhance.label': 'Enhance picture',
  'set.enhance.desc':
    'Master switch for the tools below. Leave it off for good sources — it only helps low-quality TV and IPTV, and softens a clean picture.\nTurning it off keeps your settings, so you can flip it back on anytime.',
  'set.deblock.label': 'Deblock',
  'set.deblock.desc':
    'Cleans up the blocking and mosquito noise of heavily compressed video — most live TV and IPTV.\nHigher settings clean more but cost more CPU. Off for good sources; it softens clean video.',
  'opt.deblock.off': 'Off',
  'opt.deblock.low': 'Low',
  'opt.deblock.mid': 'Medium',
  'opt.deblock.high': 'High',
  'set.nr.label': 'Denoise',
  'set.nr.desc':
    'Smooths compression noise and grain that deblock leaves behind. Spatial only, so it never trails on motion — but it can soften fine detail.\nFor grainy, noisy TV; leave off for clean sources.',
  'set.sharpen.label': 'Sharpen',
  'set.sharpen.desc': 'Crispens soft, low-quality video. A little goes a long way — too much brings noise back.',
  'set.artcnn.label': 'Upscale detail (ArtCNN)',
  'set.artcnn.desc':
    'Neural 2× reconstruction of luma (brightness) detail on low-resolution sources — the biggest step-up for soft, low-res video. Idle at native resolution.\nAdds GPU load; best on clean but low-res content, not noisy streams.',
  'set.cfl.label': 'Colour reconstruction (CfL)',
  'set.cfl.desc':
    'Rebuilds colour detail from the luma channel (chroma-from-luma) — cleaner colour edges and less bleeding on 4:2:0 video.\nSubtle; helps most on saturated edges and coloured text.',
  'set.sec.screenshots': 'Screenshots',
  'set.sec.controls': 'Controls',
  'set.sec.window': 'Window',
  'set.sec.experimental': 'Experimental',
  'set.sec.about': 'About',

  'set.uiLang.label': 'Interface language',
  'set.uiLang.desc':
    "The language used for Lunoir's menus and settings. Separate from the preferred audio and subtitle languages below, which select tracks within the video.",

  'set.frost.label': 'Frosted-glass transparency',
  'set.frost.desc':
    'Adjusts how transparent the frosted glass of the panels and controls is. Higher is more see-through; lower is more solid.',

  // Multi-line descriptions carry their own \n breaks; the renderer splits on them
  // so each language wraps where it reads best, rather than at a fixed English break.

  'set.scanFolder.label': 'Scan folder into playlist',
  'set.scanFolder.desc': 'When you open a file, also queue the other videos in its folder.',
  'set.resume.label': 'Resume playback',
  'set.resume.desc': 'Remember the position in each file and return to it when the file is reopened.',
  'set.resumePlaylist.label': 'Resume playlists',
  'set.resumePlaylist.desc': 'Reopening a playlist file or link returns to the last video watched in it.',

  'set.keepPitch.label': 'Keep pitch when changing speed',
  'set.keepPitch.desc':
    'Time-stretch the audio so voices keep their natural pitch at higher playback speeds.',
  'set.passthrough.label': 'Audio passthrough',
  'set.passthrough.desc':
    'Send compressed audio as a bitstream to an external receiver or DAC, which decodes it instead of Lunoir.\nRequires hardware that supports the format. Unsupported formats will play no sound.',
  'set.audioLang.label': 'Preferred audio language',
  'set.subLang.label': 'Preferred subtitle language',
  // Audio and subtitle share the same English wording but have separate keys so
  // the Chinese can say "audio track" vs "subtitle" in each.
  'set.audioLang.desc':
    "Select this language automatically when a file is opened.\nDefault uses the file's own track order.",
  'set.subLang.desc':
    "Select this language automatically when a file is opened.\nDefault uses the file's own track order.",
  'set.subsDefault.label': 'Subtitles on by default',
  'set.subCodepage.label': 'Subtitle encoding',
  'set.subCodepage.desc':
    'For external text subtitles; UTF-8 is always recognized first.\nReopen the video to apply changes to loaded subtitles.',
  'set.autoLoadSubs.label': 'Auto-load external subtitles',
  'set.autoLoadSubs.desc': 'Load matching .srt and .ass files found alongside the video.',
  'set.hdrSubPeak.label': 'HDR subtitle brightness',
  'set.hdrSubPeak.desc':
    'Peak luminance, in nits, for text subtitles (SRT/ASS) over HDR video. Lower values are dimmer.\nImage subtitles (PGS, as used on Blu-ray) are not supported by mpv. SDR playback is unaffected.',

  'set.subFont.label': 'Font',
  'set.subFont.desc':
    'Applies to text subtitles (SRT/ASS without their own styling). Choose a face with full coverage of your subtitle language; missing glyphs fall back to another face mid-sentence.',
  'set.subSize.label': 'Font size',
  'set.subSpacing.label': 'Letter spacing',
  'set.subSpacing.desc': 'Additional space between characters.',
  'set.subOutline.label': 'Outline',
  'set.subOutline.desc':
    'Thickness of the dark border that keeps subtitles legible over bright scenes.',
  'set.subBold.label': 'Bold',
  'set.subBackground.label': 'Subtitle background',
  'set.subBackground.desc':
    'Add a black background to unstyled text subtitles. ASS/SSA keep their own styles; image subtitles are unaffected.',
  'set.subBackgroundOpacity.label': 'Background opacity',
  'set.subMargin.label': 'Distance from bottom',
  'set.subMargin.desc':
    'The default resting position. Adjust ▸ subtitle position in the right panel offsets the current video without changing this value.',

  'set.hwdec.label': 'Hardware decoding',
  'set.hwdec.auto': 'GPU decoding. Most efficient, and the right choice almost always.',
  'set.hwdec.autoCopy':
    'Still decodes on the GPU, but copies every frame back to system memory. Only worth trying if the picture is wrong — torn, blocky or oddly coloured — while decoding otherwise works.',
  'set.hwdec.off':
    'Decode on the CPU. The most compatible option and the last thing to try; costly at 4K.',
  'set.deint.label': 'Deinterlacing',
  'set.deint.desc':
    'Broadcast video (1080i, 576i — most live TV, DVDs and TV recordings) stores each frame as two half-height fields captured a fraction of a second apart. On a modern display they show as comb-like teeth along moving edges.\nAuto only steps in when the source says it’s interlaced, so progressive video is left untouched. Force it on if a channel is mislabelled.',
  'set.quality.label': 'Online video quality',
  'set.quality.desc':
    'An upper limit. Actual quality still depends on the source: a video capped at 1080p plays at 1080p regardless of this setting. Best selects the highest the source offers. Applies to the next stream.',
  'set.cookies.label': 'Use browser cookies',
  'set.cookies.desc':
    'Reads cookies from your signed-in browser so member, age-restricted and Premium videos can play. Disabled by default.',
  'set.cookiesFrom.label': 'Cookies from',

  'set.shotSubs.label': 'Include subtitles',
  'set.shotSubs.desc': 'Include the on-screen subtitles in the saved image.',
  'set.shotFormat.label': 'Format',
  'set.shotFormat.desc':
    'PNG is lossless. JPG produces much smaller files at quality 95, where the loss is close to invisible.',
  'set.shotDir.label': 'Save folder',
  'set.shotDir.desc': 'Where screenshots are saved. Enter a path or browse for one.',
  'set.shotDir.browse': 'Browse…',
  'set.recDir.label': 'Recording folder',
  'set.recDir.desc': 'Where live recordings are saved. Enter a path or browse for one.',

  'set.oscStyle.label': 'Controls style',
  'set.oscStyle.desc1':
    'Floating: a compact bar over the picture, hidden after a moment of inactivity.',
  'set.oscStyle.desc2':
    'Docked: full width at the bottom of the window. Windowed, the video makes room for it — so it never covers the picture, and never hides.',

  'set.oscBlur.label': 'Playback controls background blur',
  'set.oscBlur.desc': 'Turn off to see the picture more clearly through the controls.',

  'set.oscDelay.label': 'Auto-hide delay',
  'set.oscDelay.desc1':
    'How long the on-screen controls remain visible after the pointer stops moving.',
  'set.oscDelay.desc2': 'Default is 5 seconds.',

  'set.seekPreview.label': 'Seek bar thumbnails',
  'set.seekPreview.desc':
    'When hovering the seek bar, show a preview of that moment. Local files only.',

  'set.rememberWindow.label': 'Remember size & position',
  'set.rememberVolume.label': 'Remember volume',

  'set.update.label': 'Version',
  'set.update.check': 'Check for updates',
  'set.ytdl.label': 'Online video support',
  'set.ytdl.desc':
    'Online video is resolved by yt-dlp, which Lunoir refreshes on its own every couple of weeks.\nUpdate it by hand if a site stops playing — they change often, and an older yt-dlp is the usual reason.',
  'set.ytdl.update': 'Update now',
  'set.ytdl.working': 'Downloading…',
  'set.ytdl.done': 'Updated to the latest version',
  'set.ytdl.failed': 'Couldn’t update — check your connection',
  'main.ytdlUpdated': 'Online video support updated — try again',
  'set.autoUpdate.label': 'Check on startup',
  'set.autoUpdate.desc': 'Silently check for a newer version when Lunoir starts.',

  'set.timeline.label': 'Timeline',
  'set.timeline.desc':
    'Stitch the local files in the playlist into one continuous video with a single timeline and seek bar — for watching a folder of clips end to end.\nPlayback may briefly stutter where clips of different formats meet. When on, a toggle appears in the playlist panel.',
  'set.pinOscTrim.label': 'Keep controls visible while trimming',
  'set.pinOscTrim.desc':
    'While setting a clip’s in/out points, don’t auto-hide the on-screen controls, so the handles stay reachable.',

  // ---- updates (Home button + About section) ----
  'update.newVersion': 'New version available',
  'update.clickToDownload': 'Click to download',
  'update.current': 'Current version {version}',
  'update.checking': 'Checking…',
  'update.latest': 'You’re on the latest version',
  'update.found': 'New version {version} available',
  'update.checkFailed': 'Couldn’t check — try again later',
  'update.download': 'Download',

  // option lists (format, codec and browser names are never translated)
  'opt.hwdec.auto': 'Auto',
  'opt.hwdec.autoCopy': 'Auto (copy back)',
  'opt.hwdec.off': 'Off (software)',
  'opt.deint.auto': 'Auto (when the source is interlaced)',
  'opt.deint.on': 'Always on',
  'opt.deint.off': 'Off',
  'opt.quality.best': 'Best',
  'opt.oscStyle.floating': 'Floating',
  'opt.oscStyle.docked': 'Docked',
  'opt.shot.png': 'PNG (lossless)',
  'opt.shot.jpg': 'JPG (high quality)',
  'opt.subCodepage.auto': 'Auto-detect',
  'opt.subFont.system': 'System default (sans-serif)',
  'opt.lang.english': 'English',
  'opt.lang.chinese': 'Chinese',
  'opt.lang.japanese': 'Japanese',
  'opt.lang.korean': 'Korean',
  'opt.lang.french': 'French',
  'opt.lang.german': 'German',
  'opt.lang.spanish': 'Spanish',
  'opt.lang.italian': 'Italian',
  'opt.lang.russian': 'Russian',
  'opt.lang.portuguese': 'Portuguese',
  'opt.uiLang.system': 'System',
  'opt.clipFps.original': 'Original frame rate',

  // ---- right panel: tabs ----
  'panel.tab.audioSub': 'Audio & Sub',
  'panel.tab.playlist': 'Playlist',
  'panel.tab.channels': 'Channels',
  'panel.tab.chapters': 'Chapters',
  'panel.tab.clips': 'Clips', // the playlist tab's name while the Timeline is on

  // ---- right panel: playlist ----
  'panel.empty.queue': 'Nothing queued',
  'panel.repeat.off': 'Repeat: off',
  'panel.repeat.all': 'Repeat: all',
  'panel.repeat.one': 'Repeat: one',
  'panel.shuffle.on': 'Shuffle: on',
  'panel.shuffle.off': 'Shuffle: off',
  'panel.merge.on': 'Timeline: on',
  'panel.merge.off': 'Timeline: off',
  'panel.addFiles': 'Add files',
  'panel.savePlaylist': 'Save playlist',
  'panel.saveSource': 'Save this source',
  'panel.searchChannels': 'Search channels',
  'panel.ungrouped': 'Ungrouped',
  'panel.noMatches': 'No matching channels',
  'panel.removeCurrent': 'Remove current',

  // ---- "watch as one" (merged timeline) ----
  'timeline.title': 'Timeline',
  'timeline.resetRange': 'Reset range',

  // ---- right panel: chapters ----
  'panel.empty.chapters': 'No chapters',
  'panel.chapterN': 'Chapter {n}',

  // ---- right panel: tracks (audio & sub) ----
  'panel.sec.audio': 'Audio',
  'panel.sec.subtitles': 'Subtitles',
  'panel.empty.audio': 'No audio tracks',
  'panel.subNone': 'None',
  'panel.addAudio': 'Add audio…',
  'panel.addSub': 'Add subtitle…',
  'panel.trackN': 'Track {n}',

  // ---- right panel: subtitle/audio adjust ----
  'adjust.label': 'Adjust',
  'adjust.active': 'Adjustments active',
  'adjust.reset': 'Reset',
  'adjust.delay': 'Delay',
  'adjust.position': 'Position',
  'adjust.size': 'Size',
  'adjust.brightness': 'Brightness',
  'adjust.earlier': 'Earlier (−0.1s)',
  'adjust.later': 'Later (+0.1s)',
  'adjust.moveUp': 'Move up',
  'adjust.moveDown': 'Move down',
  'adjust.smaller': 'Smaller',
  'adjust.larger': 'Larger',
  'adjust.dimmer': 'Dimmer',
  'adjust.brighter': 'Brighter',
  'adjust.imageSubHint': 'Image subtitle — position & delay only',

  // ---- right-click menu ----
  'menu.previous': 'Previous',
  'menu.next': 'Next',
  'menu.prevChapter': 'Previous chapter',
  'menu.nextChapter': 'Next chapter',
  'menu.speed': 'Speed',
  'menu.speedNormal': 'Normal',
  'menu.aspect': 'Aspect ratio',
  'menu.aspectStretch': 'Stretch to fill',
  'menu.abStart': 'A-B loop: set start (A)',
  'menu.abEnd': 'A-B loop: set end (B)',
  'menu.abClear': 'A-B loop: clear',
  'menu.screenshot': 'Screenshot',
  'menu.record': 'Start recording',
  'menu.stopRecord': 'Stop recording',
  'menu.tcOverlay': 'Timecode overlay',
  'menu.favourite': 'Save to library',
  'menu.hideTitleBar': 'Hide title bar',
  'menu.mini': 'Mini player',
  'mini.exit': 'Exit mini player',
  'menu.home': 'Back to Home',
  'menu.openFile': 'Open file…',
  'menu.openUrl': 'Open URL…',
  'menu.fullscreen': 'Fullscreen',

  // ---- toasts (renderer) ----
  'toast.speedNormal': 'Normal speed',
  'toast.speed': 'Speed {v}×',
  'toast.screenshotSaved': 'Screenshot saved to Pictures › Lunoir',
  'toast.recordingSaved': 'Recording saved: {name}',
  'toast.favourited': 'Saved to library',
  'toast.alreadyFav': 'Already in your library',
  'toast.unfavourited': 'Removed from library',
  'toast.loading': 'Loading…',

  // ---- toasts / dialogs (main process) ----
  'main.fetchingYtdl': 'Fetching yt-dlp…',
  'main.ytdlFailed': "Couldn't fetch yt-dlp",
  'main.loadingPlaylist': 'Loading playlist…',
  'main.playlistFailed': "Couldn't load playlist",
  'main.noMedia': 'No playable media in this folder',
  'main.skippedMissing': 'Skipped a missing file',
  'main.noPlayable': 'File not found — please check the file',
  'main.loadFailed': 'Can’t play this — the source may be offline',
  'main.folderTruncated': 'Folder has {count} videos — loading the first {max}',
  'main.resumed': 'Resumed from {time}',
  'dlg.selectFolder': 'Select a folder (a video folder, or a Blu-ray/DVD disc)',
  'dlg.addAudio': 'Add Audio',
  'dlg.addSubtitle': 'Add Subtitle',
  'dlg.addToPlaylist': 'Add to Playlist',
  'dlg.openMedia': 'Open Media',
  'dlg.chooseShotDir': 'Choose screenshot folder',
  'dlg.chooseRecDir': 'Choose recording folder',
  'dlg.filter.subtitles': 'Subtitles',
  'dlg.filter.media': 'Media',
  'dlg.filter.allFiles': 'All Files',

  // ---- native app menu (hidden in the frameless window; reachable by shortcut) ----
  'appmenu.file': 'File',
  'appmenu.open': 'Open…',
  'appmenu.openFolder': 'Open Folder…',
  'appmenu.view': 'View',

  // ---- file info overlay (i key) ----
  'info.title': 'File Info',
  'info.video': 'Video',
  'info.audio': 'Audio',
  'info.codec': 'Codec',
  'info.resolution': 'Resolution',
  'info.frameRate': 'Frame rate',
  'info.bitRate': 'Video bit rate',
  'info.overallBitRate': 'Overall bit rate',
  'info.fileSize': 'File size',
  'info.bitDepth': 'Bit depth',
  'info.colorSpace': 'Color space',
  'info.hdr': 'HDR',
  'info.container': 'Container',
  'info.duration': 'Duration',
  'info.noData': 'No media info available'
}

export type Key = keyof typeof en
