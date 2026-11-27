// 扫描 public/images/wallpapers/ 下的分类文件夹，生成壁纸清单。
// 由 scripts/sync-wallpapers.mjs 自动生成，请勿手动编辑。
// 新增图片后运行：pnpm sync:wallpapers（pnpm dev / pnpm build 也会自动执行）

export interface WallpaperEntry {
  file: string
  category: string
  source: string
}

export const wallpaperCategories = ["scenery","sky","city","daily","girls"] as const

export const wallpaperPaths: Record<string, string[]> = {
  "scenery": [
    "/images/wallpapers/scenery/wallhaven-21j11g.jpg",
    "/images/wallpapers/scenery/wallhaven-6l7m76.jpg",
    "/images/wallpapers/scenery/wallhaven-8gpe31.jpg",
    "/images/wallpapers/scenery/wallhaven-yqw88g.jpg"
  ],
  "sky": [
    "/images/wallpapers/sky/wallhaven-7jm33o.jpg",
    "/images/wallpapers/sky/wallhaven-gwv88d.jpg",
    "/images/wallpapers/sky/wallhaven-k8rx7q.jpg",
    "/images/wallpapers/sky/wallhaven-pomr6m.jpg"
  ],
  "city": [
    "/images/wallpapers/city/wallhaven-21j36y.jpg",
    "/images/wallpapers/city/wallhaven-qr5mdl.jpg",
    "/images/wallpapers/city/wallhaven-rqw6d1.jpg",
    "/images/wallpapers/city/wallhaven-w5w136.jpg"
  ],
  "daily": [
    "/images/wallpapers/daily/wallhaven-6l7d6q.jpg",
    "/images/wallpapers/daily/wallhaven-7jmx19.jpg",
    "/images/wallpapers/daily/wallhaven-jervly.jpg"
  ],
  "girls": [
    "/images/wallpapers/girls/home-wallpaper.jpg",
    "/images/wallpapers/girls/wallhaven-21jgpg.jpg",
    "/images/wallpapers/girls/wallhaven-3l2vm3.jpg",
    "/images/wallpapers/girls/wallhaven-3z9dz9.jpg",
    "/images/wallpapers/girls/wallhaven-6le9xw.jpg",
    "/images/wallpapers/girls/wallhaven-858k3j.jpg",
    "/images/wallpapers/girls/wallhaven-gwvqqq.jpg",
    "/images/wallpapers/girls/wallhaven-lyrq7l.jpg",
    "/images/wallpapers/girls/wallhaven-mlry2y.jpg",
    "/images/wallpapers/girls/wallhaven-rqw2g7.jpg",
    "/images/wallpapers/girls/wallhaven-rqw7ej.jpg",
    "/images/wallpapers/girls/wallhaven-rrdgp1.jpg",
    "/images/wallpapers/girls/wallhaven-w5w83x.jpg",
    "/images/wallpapers/girls/wallhaven-yqw73d.jpg",
    "/images/wallpapers/girls/wallhaven-yxoejx.jpg",
    "/images/wallpapers/girls/wallhaven-zyxq6j.jpg"
  ],
}

/** 全部壁纸路径，按分类顺序拼接 */
export const allWallpaperPaths: string[] = Object.values(wallpaperPaths).flat()

export const wallpapers: WallpaperEntry[] = [
  {
    "file": "/images/wallpapers/scenery/wallhaven-21j11g.jpg",
    "category": "scenery",
    "source": "https://wallhaven.cc/w/21j11g",
    "size": 473417
  },
  {
    "file": "/images/wallpapers/scenery/wallhaven-6l7m76.jpg",
    "category": "scenery",
    "source": "https://wallhaven.cc/w/6l7m76",
    "size": 190437
  },
  {
    "file": "/images/wallpapers/scenery/wallhaven-8gpe31.jpg",
    "category": "scenery",
    "source": "https://wallhaven.cc/w/8gpe31",
    "size": 395306
  },
  {
    "file": "/images/wallpapers/scenery/wallhaven-yqw88g.jpg",
    "category": "scenery",
    "source": "https://wallhaven.cc/w/yqw88g",
    "size": 109328
  },
  {
    "file": "/images/wallpapers/sky/wallhaven-7jm33o.jpg",
    "category": "sky",
    "source": "https://wallhaven.cc/w/7jm33o",
    "size": 189084
  },
  {
    "file": "/images/wallpapers/sky/wallhaven-gwv88d.jpg",
    "category": "sky",
    "source": "https://wallhaven.cc/w/gwv88d",
    "size": 778073
  },
  {
    "file": "/images/wallpapers/sky/wallhaven-k8rx7q.jpg",
    "category": "sky",
    "source": "https://wallhaven.cc/w/k8rx7q",
    "size": 235259
  },
  {
    "file": "/images/wallpapers/sky/wallhaven-pomr6m.jpg",
    "category": "sky",
    "source": "https://wallhaven.cc/w/pomr6m",
    "size": 287858
  },
  {
    "file": "/images/wallpapers/city/wallhaven-21j36y.jpg",
    "category": "city",
    "source": "https://wallhaven.cc/w/21j36y",
    "size": 735307
  },
  {
    "file": "/images/wallpapers/city/wallhaven-qr5mdl.jpg",
    "category": "city",
    "source": "https://wallhaven.cc/w/qr5mdl",
    "size": 621466
  },
  {
    "file": "/images/wallpapers/city/wallhaven-rqw6d1.jpg",
    "category": "city",
    "source": "https://wallhaven.cc/w/rqw6d1",
    "size": 442531
  },
  {
    "file": "/images/wallpapers/city/wallhaven-w5w136.jpg",
    "category": "city",
    "source": "https://wallhaven.cc/w/w5w136",
    "size": 536119
  },
  {
    "file": "/images/wallpapers/daily/wallhaven-6l7d6q.jpg",
    "category": "daily",
    "source": "https://wallhaven.cc/w/6l7d6q",
    "size": 728189
  },
  {
    "file": "/images/wallpapers/daily/wallhaven-7jmx19.jpg",
    "category": "daily",
    "source": "https://wallhaven.cc/w/7jmx19",
    "size": 1270935
  },
  {
    "file": "/images/wallpapers/daily/wallhaven-jervly.jpg",
    "category": "daily",
    "source": "https://wallhaven.cc/w/jervly",
    "size": 244930
  },
  {
    "file": "/images/wallpapers/girls/home-wallpaper.jpg",
    "category": "girls",
    "source": "https://sakura.valaxy.site/",
    "size": 1126165
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-21jgpg.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/21jgpg",
    "size": 190770
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-3l2vm3.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/3l2vm3",
    "size": 1431922
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-3z9dz9.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/3z9dz9",
    "size": 548302
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-6le9xw.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/6le9xw",
    "size": 749339
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-858k3j.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/858k3j",
    "size": 1221099
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-gwvqqq.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/gwvqqq",
    "size": 374000
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-lyrq7l.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/lyrq7l",
    "size": 448158
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-mlry2y.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/mlry2y",
    "size": 256484
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-rqw2g7.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/rqw2g7",
    "size": 460645
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-rqw7ej.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/rqw7ej",
    "size": 245056
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-rrdgp1.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/rrdgp1",
    "size": 680749
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-w5w83x.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/w5w83x",
    "size": 275089
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-yqw73d.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/yqw73d",
    "size": 461203
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-yxoejx.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/yxoejx",
    "size": 1917415
  },
  {
    "file": "/images/wallpapers/girls/wallhaven-zyxq6j.jpg",
    "category": "girls",
    "source": "https://wallhaven.cc/w/zyxq6j",
    "size": 454119
  }
]
