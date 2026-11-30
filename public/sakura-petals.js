/**
 * 全站持续的樱花飘落效果
 *
 * - canvas 固定在视口，pointer-events: none，不挡交互
 * - 页面内跳转（SPA）时不重建，动画一直持续
 * - 尊重 prefers-reduced-motion，标签页隐藏时暂停，省电
 */
(function () {
  if (window.__RIB_PETALS__)
    return
  window.__RIB_PETALS__ = true

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce)
    return

  var canvas = document.createElement('canvas')
  canvas.id = 'rib-petals'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.appendChild(canvas)

  var ctx = canvas.getContext('2d')
  var dpr = Math.min(window.devicePixelRatio || 1, 2)
  var image = new Image()
  var loaded = false
  var petals = []
  var rafId = null
  var active = true
  var last = 0

  image.onload = function () { loaded = true }
  image.src = '/images/sakura-petal.png'

  function petalCount() {
    if (window.innerWidth < 640)
      return 14
    if (window.innerWidth < 1100)
      return 24
    return 36
  }

  function makePetal(spawnTop) {
    return {
      x: Math.random() * window.innerWidth,
      y: spawnTop ? -40 - Math.random() * window.innerHeight * 0.5 : Math.random() * window.innerHeight,
      scale: 0.35 + Math.random() * 0.75,
      alpha: 0.35 + Math.random() * 0.45,
      rotation: Math.random() * Math.PI * 2,
      drift: -0.55 + Math.random() * 0.5,
      fall: 0.5 + Math.random() * 0.9,
      spin: (Math.random() - 0.5) * 0.02,
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.floor(window.innerWidth * dpr)
    canvas.height = Math.floor(window.innerHeight * dpr)
    canvas.style.width = window.innerWidth + 'px'
    canvas.style.height = window.innerHeight + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    var target = petalCount()
    while (petals.length < target)
      petals.push(makePetal(false))
    if (petals.length > target)
      petals.length = target
  }

  function step(now) {
    rafId = null
    if (!active)
      return
    // 限制到 ~60fps，低性能设备上按时间步进
    if (!last)
      last = now
    var delta = Math.min((now - last) / 16.67, 3)
    last = now

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    var w = window.innerWidth
    var h = window.innerHeight

    for (var i = 0; i < petals.length; i++) {
      var p = petals[i]
      p.x += p.drift * delta
      p.y += p.fall * delta
      p.rotation += p.spin * delta

      if (p.y > h + 60 || p.x < -80 || p.x > w + 80) {
        var fresh = makePetal(true)
        fresh.x = p.drift < 0 ? w + Math.random() * 80 : -Math.random() * 80
        petals[i] = fresh
        continue
      }

      if (!loaded)
        continue

      var size = 34 * p.scale
      ctx.save()
      ctx.globalAlpha = p.alpha
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.drawImage(image, -size / 2, -size / 2, size, size)
      ctx.restore()
    }

    rafId = requestAnimationFrame(step)
  }

  function start() {
    if (rafId !== null)
      return
    last = 0
    rafId = requestAnimationFrame(step)
  }

  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
  }

  document.addEventListener('visibilitychange', function () {
    active = !document.hidden
    if (active)
      start()
    else
      stop()
  })

  window.addEventListener('resize', resize, { passive: true })

  resize()
  start()
})()
