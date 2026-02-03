// 简单的 JSON 文件数据库
import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'data', 'news.json');

// 确保数据目录存在
function ensureDataDir() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// 读取所有新闻
export function getAllNews() {
  try {
    ensureDataDir();
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Error reading news data:', error);
    return [];
  }
}

// 保存所有新闻
export function saveNews(news) {
  try {
    ensureDataDir();
    fs.writeFileSync(DB_FILE, JSON.stringify(news, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving news data:', error);
    return false;
  }
}

// 获取最新新闻
export function getLatestNews(limit = 20) {
  const news = getAllNews();
  return news
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, limit);
}

// 根据分类获取新闻
export function getNewsByCategory(category, limit = 20) {
  const news = getAllNews();
  return news
    .filter(item => item.category === category)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, limit);
}

// 获取热门新闻
export function getTrendingNews(limit = 5) {
  const news = getAllNews();
  return news
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, limit);
}

// 搜索新闻
export function searchNews(query, limit = 20) {
  const news = getAllNews();
  const lowerQuery = query.toLowerCase();
  return news
    .filter(item =>
      item.title.toLowerCase().includes(lowerQuery) ||
      item.description.toLowerCase().includes(lowerQuery) ||
      item.content?.toLowerCase().includes(lowerQuery)
    )
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, limit);
}
