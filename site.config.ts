import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  url: 'https://blog.rickw.xyz/',
  lang: 'zh-CN',
  languages: ['zh-CN'],
  timezone: 'Asia/Shanghai',
  title: 'RiB',
  subtitle: 'Have some RiBs!',
  favicon: '/favicon.svg',
  author: {
    name: 'Rick',
    avatar: '/favicon.svg',
    email: '',
    link: 'https://github.com/Rick816-bit',
    status: {
      emoji: '🪶',
      message: 'Have some RiBs!',
    },
    intro: '记录想法、学习和生活。',
  },
  description: 'RiB 是 Rick 记录想法、学习和生活的个人博客。',
  social: [
    {
      name: 'RSS',
      link: '/atom.xml',
      icon: 'i-ri-rss-line',
      color: 'orange',
    },
    {
      name: 'GitHub',
      link: 'https://github.com/Rick816-bit',
      icon: 'i-ri-github-line',
      color: '#6e5494',
    },
  ],

  search: {
    enable: true,
    provider: 'local',
  },

  // 文章封面是随机数组，分享图用固定的一张兜底
  seo: {
    ogImage: '/images/wallpapers/girls/wallhaven-3l2vm3.jpg',
  },

  comment: {
    enable: true,
  },

  // 不显示文章底部的版权声明块
  license: {
    enabled: false,
  },

  // Tip and sponsor QR codes are off. Uncomment and replace the example to enable them.
  sponsor: {
    enable: false,
    // title: 'Sponsor',
    // methods: [
    //   {
    //     name: 'Example',
    //     url: 'https://example.com/sponsor-qr.png',
    //     color: '#00A3EE',
    //     icon: 'i-ri-heart-line',
    //   },
    // ],
  },

  // `pnpm build` writes dist/llms.txt, dist/llms-full.txt, and post Markdown.
  // That publishes post Markdown with the site. Turn it off with `llms.enable: false`.
  llms: {
    enable: true,
  },
})
