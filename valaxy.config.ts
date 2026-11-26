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
    base: '/blog-valaxy/',
  },

  themeConfig: {
    ui: {
      primary: '#ff4e6a',
    },

    hero: {
      title: 'RiB',
      motto: 'Have some RiBs!',
      urls: [
        'https://valaxy-theme-sakura.s3.bitiful.net/wallpaper-2025%2Fwallhaven-858k3j.jpg',
        'https://valaxy-theme-sakura.s3.bitiful.net/wallpaper-2025%2Fwallhaven-3l2vm3.jpg',
        'https://valaxy-theme-sakura.s3.bitiful.net/wallpaper-2025%2Fwallhaven-3z9dz9.jpg',
        'https://valaxy-theme-sakura.s3.bitiful.net/wallpaper-2025%2Fwallhaven-rrdgp1.jpg',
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
          img: 'https://valaxy-theme-sakura.s3.bitiful.net/wallpaper-2025%2Fwallhaven-yxoejx.jpg',
        },
        {
          title: '浏览分类',
          desc: '按主题发现文章',
          link: '/categories/',
          img: 'https://valaxy-theme-sakura.s3.bitiful.net/wallpaper-2025%2Fwallhaven-zyxq6j.jpg',
        },
        {
          title: '友情链接',
          desc: '值得访问的站点与项目',
          link: '/links/',
          img: 'https://valaxy-theme-sakura.s3.bitiful.net/home-wallpaper.jpg',
        },
      ],
    },

    postList: {
      text: '最新文章',
      isImageReversed: true,
      defaultImage: [
        'https://valaxy-theme-sakura.s3.bitiful.net/wallpaper-2025%2Fwallhaven-858k3j.jpg',
        'https://valaxy-theme-sakura.s3.bitiful.net/wallpaper-2025%2Fwallhaven-3l2vm3.jpg',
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
