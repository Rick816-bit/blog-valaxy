import type { ThemeUserConfig } from 'valaxy-theme-sakura'
import { defineValaxyConfig } from 'valaxy'
import { HitokotoType, addonHitokoto } from 'valaxy-addon-hitokoto'
import { addonVercount } from 'valaxy-addon-vercount'
import { addonWaline } from 'valaxy-addon-waline'

// add icons what you will need
const safelist = [
  'i-ri-home-line',
  'i-ri-archive-line',
  'i-ri-folder-2-line',
  'i-ri-price-tag-3-line',
  'i-ri-links-line',
  'i-ri-user-3-line',
  'i-ri-github-line',
  'i-ri-eye-line',
  'i-ri-user-line',
  'i-ri-radar-line',
  'i-ri-image-line',
]

/**
 * User Config
 */
export default defineValaxyConfig<ThemeUserConfig>({
  // site config see site.config.ts

  theme: 'sakura',

  // Local read-only MCP stays off. Uncomment to enable it while running `pnpm dev`.
  // Production builds do not include the server.
  // https://valaxy.site/guide/work-with-ai#mcp
  // mcp: true,

  vite: {
    base: '/',
  },

  themeConfig: {
    ui: {
      primary: '#ff4e6a',
    },

    hero: {
      title: 'RiB',
      motto: 'Have some RiBs!',
      urls: [
        // scenery
        '/images/wallpapers/scenery/wallhaven-21j11g.jpg',
        '/images/wallpapers/scenery/wallhaven-8gpe31.jpg',
        // sky
        '/images/wallpapers/sky/wallhaven-7jm33o.jpg',
        '/images/wallpapers/sky/wallhaven-gwv88d.jpg',
        '/images/wallpapers/sky/wallhaven-k8rx7q.jpg',
        '/images/wallpapers/sky/wallhaven-pomr6m.jpg',
        // city
        '/images/wallpapers/city/wallhaven-21j36y.jpg',
        '/images/wallpapers/city/wallhaven-qr5mdl.jpg',
        '/images/wallpapers/city/wallhaven-w5w136.jpg',
        // daily
        '/images/wallpapers/daily/wallhaven-6l7d6q.jpg',
        '/images/wallpapers/daily/wallhaven-7jmx19.jpg',
        '/images/wallpapers/daily/wallhaven-jervly.jpg',
        // girls
        '/images/wallpapers/girls/home-wallpaper.jpg',
        '/images/wallpapers/girls/wallhaven-21jgpg.jpg',
        '/images/wallpapers/girls/wallhaven-3l2vm3.jpg',
        '/images/wallpapers/girls/wallhaven-3z9dz9.jpg',
        '/images/wallpapers/girls/wallhaven-6le9xw.jpg',
        '/images/wallpapers/girls/wallhaven-858k3j.jpg',
        '/images/wallpapers/girls/wallhaven-gwvqqq.jpg',
        '/images/wallpapers/girls/wallhaven-rqw2m1.jpg',
        '/images/wallpapers/girls/wallhaven-rqw7ej.jpg',
        '/images/wallpapers/girls/wallhaven-rrdgp1.jpg',
        '/images/wallpapers/girls/wallhaven-yqw73d.jpg',
        '/images/wallpapers/girls/wallhaven-yxoejx.jpg',
        '/images/wallpapers/girls/wallhaven-zyxq6j.jpg',
      ],
      randomUrls: true,
      fixedImg: true,
      style: 'dim',
      typewriter: true,
      enableHitokoto: true,
      socialStyle: 'merge',
      socials: [
        {
          name: 'GitHub',
          link: 'https://github.com/Rick816-bit',
          icon: 'i-ri-github-line',
          color: '#fff',
        },
      ],
    },

    navbar: [
      { text: '首页', link: '/', icon: 'i-ri-home-line' },
      { text: '归档', link: '/archives/', icon: 'i-ri-archive-line' },
      { text: '分类', link: '/categories/', icon: 'i-ri-folder-2-line' },
      { text: '标签', link: '/tags/', icon: 'i-ri-price-tag-3-line' },
      { text: '友链', link: '/links/', icon: 'i-ri-links-line' },
      { text: '壁纸', link: '/wallpapers/', icon: 'i-ri-image-line' },
      { text: '关于', link: '/about/', icon: 'i-ri-user-3-line' },
    ],

    navbarOptions: {
      tools: ['toggleDark', 'search'],
    },

    notice: {
      message: '<b>欢迎来到 RiB！</b> 这里记录学习、开发与生活。Have some RiBs!',
    },

    pinnedPost: {
      text: 'RiB 精选',
      autoplay: true,
      interval: 4500,
      desktopItems: 3,
      entries: [
        {
          title: '关于 RiB',
          desc: '认识 Rick 与这个博客',
          link: '/about/',
          img: '/images/wallpapers/girls/wallhaven-yxoejx.jpg',
        },
        {
          title: '浏览分类',
          desc: '按主题发现文章',
          link: '/categories/',
          img: '/images/wallpapers/girls/wallhaven-zyxq6j.jpg',
        },
        {
          title: '友情链接',
          desc: '值得访问的站点与项目',
          link: '/links/',
          img: '/images/wallpapers/girls/home-wallpaper.jpg',
        },
      ],
    },

    postList: {
      text: '最新文章',
      isImageReversed: true,
      defaultImage: [
        '/images/wallpapers/scenery/wallhaven-21j11g.jpg', '/images/wallpapers/scenery/wallhaven-8gpe31.jpg',
        '/images/wallpapers/sky/wallhaven-7jm33o.jpg', '/images/wallpapers/sky/wallhaven-gwv88d.jpg',
        '/images/wallpapers/sky/wallhaven-k8rx7q.jpg', '/images/wallpapers/sky/wallhaven-pomr6m.jpg',
        '/images/wallpapers/city/wallhaven-21j36y.jpg', '/images/wallpapers/city/wallhaven-qr5mdl.jpg',
        '/images/wallpapers/city/wallhaven-w5w136.jpg', '/images/wallpapers/daily/wallhaven-6l7d6q.jpg',
        '/images/wallpapers/daily/wallhaven-7jmx19.jpg', '/images/wallpapers/daily/wallhaven-jervly.jpg',
        '/images/wallpapers/girls/home-wallpaper.jpg', '/images/wallpapers/girls/wallhaven-21jgpg.jpg',
        '/images/wallpapers/girls/wallhaven-3l2vm3.jpg', '/images/wallpapers/girls/wallhaven-3z9dz9.jpg',
        '/images/wallpapers/girls/wallhaven-6le9xw.jpg', '/images/wallpapers/girls/wallhaven-858k3j.jpg',
        '/images/wallpapers/girls/wallhaven-gwvqqq.jpg', '/images/wallpapers/girls/wallhaven-rqw2m1.jpg',
        '/images/wallpapers/girls/wallhaven-rqw7ej.jpg', '/images/wallpapers/girls/wallhaven-rrdgp1.jpg',
        '/images/wallpapers/girls/wallhaven-yqw73d.jpg', '/images/wallpapers/girls/wallhaven-yxoejx.jpg',
        '/images/wallpapers/girls/wallhaven-zyxq6j.jpg',
      ],
      categoryOrder: ['Valaxy', '开发', '随笔'],
    },

    pagination: {
      type: 'infinite-scroll',
      animation: true,
      infiniteScrollOptions: {
        preload: true,
        threshold: 0.25,
      },
    },

    footer: {
      since: 2026,
      powered: true,
    },

    tags: {
      rainbow: true,
    },

    scrollIndicator: true,
    scrollToTop: true,
    scrollLock: false,
  },

  addons: [
    addonWaline({
      serverURL: 'https://rib-black.vercel.app',
      lang: 'zh-CN',
      pageview: true,
      comment: true,
    }),
    addonHitokoto({
      args: [
        HitokotoType.Animation,
        HitokotoType.Comic,
        HitokotoType.Game,
        HitokotoType.Literature,
      ],
      maxLength: 36,
    }),
    addonVercount({
      api: 'cn',
      placeholder: '—',
    }),
  ],

  unocss: { safelist },
})
