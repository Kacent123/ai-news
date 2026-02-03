import { crawlAllNews } from '@/lib/crawler';

// 定时任务端点
export async function GET(request) {
  // 验证请求（生产环境应该添加认证）
  const authHeader = request.headers.get('authorization');
  const cronKey = process.env.CRON_SECRET;

  if (cronKey && authHeader !== `Bearer ${cronKey}`) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    console.log('Cron job started at:', new Date().toISOString());
    const count = await crawlAllNews();
    console.log('Cron job completed');

    return Response.json({
      success: true,
      count,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Cron job failed:', error);
    return Response.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}
