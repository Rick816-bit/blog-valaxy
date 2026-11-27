/**
 * RiB 全局音乐播放器（无框架依赖）
 *
 * 特点：
 * - <audio> 元素直接挂在 document.body 上，不属于 Vue 组件树，
 *   所以页面内跳转（SPA 路由切换）不会中断播放。
 * - UI 用 Shadow DOM 隔离样式，配色读取主题 CSS 变量。
 * - 播放列表来自 /music/playlist.json（由 scripts/sync-music.mjs 生成）。
 * - 记住音量 / 上次播放的曲目 / 播放状态（localStorage）。
 */
(function () {
  if (window.__RIB_MUSIC_PLAYER__)
    return
  window.__RIB_MUSIC_PLAYER__ = true

  var scriptEl = document.currentScript
  var scriptUrl = scriptEl && scriptEl.src ? scriptEl.src : location.origin + '/music-player.js'
  var PLAYLIST_URL = new URL('music/playlist.json', scriptUrl).href
  var STORAGE_KEY = 'rib-music-player'

  var state = { index: 0, volume: 0.6, intent: false, collapsed: true }
  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    if (typeof saved.volume === 'number') state.volume = saved.volume
    if (typeof saved.index === 'number') state.index = saved.index
    if (typeof saved.intent === 'boolean') state.intent = saved.intent
    if (typeof saved.collapsed === 'boolean') state.collapsed = saved.collapsed
  }
  catch (e) {}

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }
    catch (e) {}
  }

  var audio = document.createElement('audio')
  audio.id = 'rib-music-audio'
  audio.preload = 'metadata'
  audio.crossOrigin = 'anonymous'
  audio.style.display = 'none'
  document.body.appendChild(audio)

  var host = document.createElement('div')
  host.id = 'rib-music-player'
  document.body.appendChild(host)
  var root = host.attachShadow({ mode: 'open' })

  root.innerHTML = [
    '<style>',
    ':host{all:initial}',
    '.wrap{position:fixed;right:18px;bottom:18px;z-index:2147483000;font-family:inherit;color:var(--sakura-color-text,#333)}',
    '.panel{display:flex;flex-direction:column;gap:8px;width:260px;padding:12px 14px;border-radius:16px;',
    'background:var(--sakura-card-bg,rgba(255,255,255,.9));border:1px solid var(--sakura-color-divider,rgba(0,0,0,.08));',
    'backdrop-filter:blur(12px);box-shadow:0 10px 30px rgba(0,0,0,.18)}',
    '.row{display:flex;align-items:center;gap:8px}',
    '.title{flex:1;min-width:0;font-size:13px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.artist{font-size:11px;opacity:.6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    'button{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;',
    'width:28px;height:28px;border-radius:50%;transition:background .2s,transform .2s;font-size:14px;color:inherit}',
    'button:hover{background:color-mix(in srgb,var(--sakura-color-primary,#ff4e6a) 14%,transparent)}',
    'button:active{transform:scale(.94)}',
    '.play{width:34px;height:34px;background:var(--sakura-color-primary,#ff4e6a);color:#fff}',
    '.bar{position:relative;height:4px;border-radius:999px;background:var(--sakura-color-muted-background,rgba(0,0,0,.1));cursor:pointer}',
    '.bar>i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:999px;background:var(--sakura-color-primary,#ff4e6a)}',
    '.meta{display:flex;flex-direction:column;gap:2px;min-width:0}',
    '.vol{width:64px;accent-color:var(--sakura-color-primary,#ff4e6a)}',
    '.toggle{position:fixed;right:18px;bottom:18px;width:44px;height:44px;border-radius:50%;',
    'background:var(--sakura-card-bg,rgba(255,255,255,.9));border:1px solid var(--sakura-color-divider,rgba(0,0,0,.08));',
    'box-shadow:0 8px 24px rgba(0,0,0,.18);font-size:18px;color:var(--sakura-color-primary,#ff4e6a)}',
    '.toggle.spin{animation:spin 6s linear infinite}',
    '@keyframes spin{to{transform:rotate(360deg)}}',
    '.hidden{display:none}',
    '@media (max-width:640px){.panel{width:min(78vw,240px)}}',
    '</style>',
    '<div class="wrap">',
    '  <button class="toggle spin" part="toggle" title="音乐播放器" aria-label="打开音乐播放器">♪</button>',
    '  <div class="panel hidden">',
    '    <div class="row">',
    '      <div class="meta"><div class="title">加载中…</div><div class="artist"></div></div>',
    '      <button class="close" title="收起" aria-label="收起">✕</button>',
    '    </div>',
    '    <div class="bar"><i></i></div>',
    '    <div class="row">',
    '      <button class="prev" title="上一首" aria-label="上一首">⏮</button>',
    '      <button class="play" title="播放" aria-label="播放">▶</button>',
    '      <button class="next" title="下一首" aria-label="下一首">⏭</button>',
    '      <span style="flex:1"></span>',
    '      <button class="mute" title="静音" aria-label="静音">🔊</button>',
    '      <input class="vol" type="range" min="0" max="1" step="0.01" aria-label="音量">',
    '    </div>',
    '  </div>',
    '</div>',
  ].join('')

  var panel = root.querySelector('.panel')
  var toggle = root.querySelector('.toggle')
  var closeBtn = root.querySelector('.close')
  var playBtn = root.querySelector('.play')
  var prevBtn = root.querySelector('.prev')
  var nextBtn = root.querySelector('.next')
  var muteBtn = root.querySelector('.mute')
  var volEl = root.querySelector('.vol')
  var titleEl = root.querySelector('.title')
  var artistEl = root.querySelector('.artist')
  var barEl = root.querySelector('.bar')
  var fillEl = root.querySelector('.bar > i')

  var playlist = []

  function current() {
    return playlist[state.index]
  }

  function renderTrack() {
    var track = current()
    titleEl.textContent = track ? (track.title || '未知曲目') : '暂无音乐'
    artistEl.textContent = track && track.artist ? track.artist : ''
    toggle.title = track ? `音乐播放器：${track.title}` : '音乐播放器'
    if (track)
      audio.src = track.src
  }

  function renderState() {
    var playing = !audio.paused && !!audio.src
    playBtn.textContent = playing ? '⏸' : '▶'
    playBtn.setAttribute('aria-label', playing ? '暂停' : '播放')
    playBtn.title = playing ? '暂停' : '播放'
    toggle.classList.toggle('spin', playing)
    toggle.textContent = playing ? '♫' : '♪'
    muteBtn.textContent = audio.muted || audio.volume === 0 ? '🔇' : '🔊'
  }

  function load(index, autoplay) {
    if (!playlist.length)
      return
    state.index = (index + playlist.length) % playlist.length
    persist()
    renderTrack()
    if (autoplay)
      audio.play().catch(function () { renderState() })
  }

  function play() {
    if (!playlist.length)
      return
    if (!audio.src)
      renderTrack()
    audio.play().then(function () {
      state.intent = true
      persist()
      renderState()
    }).catch(function () {
      renderState()
    })
  }

  function pause() {
    audio.pause()
    state.intent = false
    persist()
    renderState()
  }

  audio.addEventListener('play', renderState)
  audio.addEventListener('pause', renderState)
  audio.addEventListener('ended', function () {
    if (playlist.length > 1)
      load(state.index + 1, true)
    else
      audio.play().catch(function () {})
  })
  audio.addEventListener('timeupdate', function () {
    var p = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0
    fillEl.style.width = p + '%'
  })

  playBtn.addEventListener('click', function () {
    if (audio.paused)
      play()
    else
      pause()
  })
  prevBtn.addEventListener('click', function () { load(state.index - 1, true) })
  nextBtn.addEventListener('click', function () { load(state.index + 1, true) })
  closeBtn.addEventListener('click', function () {
    state.collapsed = true
    persist()
    syncCollapsed()
  })
  toggle.addEventListener('click', function () {
    state.collapsed = !state.collapsed
    persist()
    syncCollapsed()
    if (!playlist.length)
      boot()
  })
  muteBtn.addEventListener('click', function () {
    audio.muted = !audio.muted
    renderState()
  })
  volEl.addEventListener('input', function () {
    audio.volume = Number(volEl.value)
    audio.muted = audio.volume === 0
    state.volume = audio.volume
    persist()
    renderState()
  })
  barEl.addEventListener('click', function (event) {
    if (!audio.duration)
      return
    var rect = barEl.getBoundingClientRect()
    audio.currentTime = ((event.clientX - rect.left) / rect.width) * audio.duration
  })

  function syncCollapsed() {
    panel.classList.toggle('hidden', state.collapsed)
    toggle.classList.toggle('hidden', !state.collapsed)
  }

  var booted = false
  function boot() {
    if (booted)
      return
    booted = true
    fetch(PLAYLIST_URL, { cache: 'no-cache' })
      .then(function (res) { return res.ok ? res.json() : [] })
      .then(function (list) {
        playlist = Array.isArray(list) ? list.filter(function (item) { return item && item.src }) : []
        if (!playlist.length) {
          titleEl.textContent = '暂无音乐'
          return
        }
        if (state.index >= playlist.length)
          state.index = 0
        audio.volume = state.volume
        volEl.value = String(state.volume)
        renderTrack()
        syncCollapsed()
        renderState()
        if (state.intent)
          audio.play().catch(function () { renderState() })
      })
      .catch(function () {
        titleEl.textContent = '播放列表加载失败'
      })
  }

  audio.volume = state.volume
  volEl.value = String(state.volume)
  syncCollapsed()
  renderState()

  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', boot, { once: true })
  else
    boot()
})()
