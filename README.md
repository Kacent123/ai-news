# AI News - AI News Aggregator

一个基于 Next.js 的 AI 新闻聚合应用，自动从多个新闻源抓取最新的 AI 和机器学习相关新闻。

## 功能特性

- 🤖 **自动爬虫**: 从多个新闻源自动抓取最新 AI 新闻
- 📰 **分类浏览**: 按照不同类别浏览新闻
- 🔍 **搜索功能**: 快速搜索感兴趣的新闻
- 📊 **热门排行**: 查看当前最受欢迎的文章
- ⏰ **定时更新**: 开发环境每分钟刷新，生产环境每天更新
- 🎨 **精美 UI**: 基于 Tailwind CSS 的现代化设计

## 技术栈

- **前端**: Next.js 15 + React 19
- **样式**: Tailwind CSS
- **爬虫**: Cheerio + node-fetch
- **数据库**: JSON 文件存储 (可扩展)
- **部署**: Vercel

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 创建 `.env.local` 文件:

```bash
cp .env.example .env.local
```

配置以下变量:

```env
# NewsAPI Key (可选)
NEWS_API_KEY=your_key_here

# Cron 密钥
CRON_SECRET=your_random_secret
```

**获取 NewsAPI Key:**
- 访问 [https://newsapi.org/](https://newsapi.org/)
- 注册账号并获取免费 API Key
- 免费版每天最多 100 次请求

### 3. 运行开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

### 4. 手动触发爬虫

```bash
npm run crawl
```

或在浏览器访问 `/api/cron`

## 项目结构

```
ai-news/
├── app/
│   ├── api/
│   │   ├── news/
│   │   │   └── route.js       # 新闻 API 和爬虫触发
│   │   └── cron/
│   │       └── route.js       # 定时任务端点
│   ├── globals.css
│   ├── layout.js
│   └── page.js                # 主页面
├── components/
│   ├── Header.js
│   ├── Hero.js
│   ├── CategoryFilter.js
│   ├── NewsCard.js
│   ├── TrendingSidebar.js
│   └── Footer.js
├── lib/
│   ├── crawler.js             # 爬虫模块
│   └── db.js                  # 数据库模块
├── data/
│   └── news.json              # 新闻数据存储
└── public/
```

## 定时任务

### 开发环境
每分钟自动刷新一次新闻数据。

### 生产环境
通过 Vercel Cron Jobs 每天凌晨 00:00 自动刷新。

## 部署到 Vercel

1. 推送代码到 GitHub

2. 在 [Vercel](https://vercel.com) 导入项目

3. 配置环境变量:
   - `NEWS_API_KEY`: 你的 NewsAPI Key
   - `CRON_SECRET`: 随机生成的密钥

4. 部署完成后，Vercel 会自动执行定时任务

## 新闻源

目前支持以下新闻源:

### API 源 (需要 NEWS_API_KEY)
- NewsAPI (AI 相关新闻聚合)

### 网页爬取源
- MIT Technology Review (AI)
- VentureBeat (AI)

## 自定义爬虫

在 `lib/crawler.js` 中添加自定义新闻源:

```javascript
{
  name: 'Your News Source',
  url: 'https://example.com/ai-news',
  category: 'AI',
  parse: async (html) => {
    const $ = cheerio.load(html);
    const items = [];

    // 解析逻辑
    $('.news-item').each((i, el) => {
      // 提取数据
    });

    return items;
  }
}
```

## 数据库

默认使用 JSON 文件存储。可以扩展为:

- **PostgreSQL**: 使用 `@vercel/postgres`
- **MongoDB**: 使用 MongoDB Atlas
- **Redis**: 使用 Redis Cloud

修改 `lib/db.js` 中的实现即可。

## 注意事项

1. **API 限制**: NewsAPI 免费版有请求限制
2. **爬虫频率**: 建议生产环境不要过于频繁爬取
3. **法律合规**: 爬取新闻时请遵守网站 robots.txt
4. **内容版权**: 新闻内容版权归原作者，仅供个人学习使用

## 扩展功能建议

- [ ] 用户订阅和通知
- [ ] 新闻评论系统
- [ ] 个人收藏夹
- [ ] 深度学习推荐算法
- [ ] 多语言支持
- [ ] 移动端优化
- [ ] PWA 支持

## License

MIT
