import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export async function getSortedPosts(): Promise<CollectionEntry<'posts'>[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getAllTags(): Promise<Map<string, number>> {
  const posts = await getSortedPosts();
  const tags = new Map<string, number>();

  posts.forEach(post => {
    post.data.tags.forEach(tag => {
      tags.set(tag, (tags.get(tag) || 0) + 1);
    });
  });

  return tags;
}

export function getAdjacentPosts(
  posts: CollectionEntry<'posts'>[],
  currentSlug: string
): { prev: CollectionEntry<'posts'> | null; next: CollectionEntry<'posts'> | null } {
  const currentIndex = posts.findIndex(post => post.slug === currentSlug);

  return {
    prev: currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null,
    next: currentIndex > 0 ? posts[currentIndex - 1] : null,
  };
}
