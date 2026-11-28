/**
 * 「归档」页专用加载提示
 *
 * - 只在导航到 /archives/ 时显示，其它页面不显示
 * - 显示在页头图片下方（#sakura-main-layout-before 的底边 + 24px）
 * - 一直显示到归档列表（.post-collapse .post-item）真正渲染出来，
 *   再等至少 400ms 才淡出，避免一闪而过
 */
(function () {
  if (window.__RIB_PAGE_LOADING__)
    return
  window.__RIB_PAGE_LOADING__ = true

  var TARGET = '/archives'
  var MIN_VISIBLE = 600
  var MAX_WAIT = 10000

  var el = document.createElement('div')
  el.id = 'rib-page-loading'
  el.setAttribute('role', 'status')
  el.innerHTML = '<span class="rib-loading-dot"></span><span>加载中~</span>'
  el.style.display = 'none'
  document.body.appendChild(el)

  var visibleSince = 0
  var enteredAt = 0
  var active = false

  function isTarget(path) {
    return String(path || '').replace(/\/+$/, '') === TARGET
  }

  function position() {
    var onArchives = isTarget(location.pathname)
    var anchor = document.querySelector('#sakura-main-layout-before')
    var header = anchor && anchor.querySelector('.sakura-page-header')
    if (onArchives && header) {
      // 已经进入归档页：显示在页头图片下方
      el.style.top = Math.max(header.getBoundingClientRect().bottom + 24, 96) + 'px'
      return
    }
    // 还在旧页面等待中：先贴近导航栏，避免落在首页大图上
    el.style.top = 'calc(var(--sakura-navbar-height, 58px) + 16px)'
  }

  function show() {
    position()
    el.style.display = 'inline-flex'
    visibleSince = Date.now()
  }

  function hide() {
    el.style.display = 'none'
    visibleSince = 0
    active = false
  }

  // 归档列表是否已经渲染出来
  function listReady() {
    var root = document.querySelector('.post-collapse')
    return !!(root && root.querySelector('.post-item'))
  }

  function finishWhenReady() {
    var start = Date.now()
    function check() {
      position()
      // 进入归档页之后也要至少显示 MIN_VISIBLE，确保在页头下方被真正看到
      var since = Math.max(visibleSince, enteredAt)
      var longEnough = Date.now() - since >= MIN_VISIBLE
      if ((listReady() && longEnough) || Date.now() - start > MAX_WAIT) {
        hide()
        return
      }
      requestAnimationFrame(check)
    }
    requestAnimationFrame(check)
  }

  function boot() {
    var container = document.getElementById('app')
    var app = container && container.__vue_app__
    var router = app && app.config && app.config.globalProperties && app.config.globalProperties.$router
    if (!router) {
      setTimeout(boot, 150)
      return
    }

    router.beforeEach(function (to) {
      if (!isTarget(to.path))
        return true
      active = true
      show()
      return true
    })

    router.afterEach(function (to) {
      if (!active)
        return
      if (!isTarget(to.path)) {
        hide()
        return
      }
      enteredAt = Date.now()
      finishWhenReady()
    })

    window.addEventListener('resize', function () {
      if (active)
        position()
    })
  }

  boot()
})()
