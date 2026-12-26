import { getCollection } from 'astro:content';

/** Published posts, newest first (drafts included in dev). */
export async function getPosts() {
  const posts = await getCollection('news', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// UTC: front matter dates have no time, so Lima time would show the previous day.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
