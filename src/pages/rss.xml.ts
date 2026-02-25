import rss from '@astrojs/rss';
import { getSortedPosts } from '@/utils/posts';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getSortedPosts();

  return rss({
    title: 'Blog',
    description: '一个极简的个人博客',
    site: context.site!,
    items: posts.map(post => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/posts/${post.slug}/`,
    })),
    customData: `<language>zh-CN</language>`,
  });
}
