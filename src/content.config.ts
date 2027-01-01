import {defineCollection} from 'astro:content'
import {glob} from 'astro/loaders'
import {z} from 'astro/zod'

const articles = (base:string) => defineCollection({
  loader:glob({pattern:'*.md',base}),
  schema:z.object({title:z.string(),date:z.string(),tag:z.string(),
    essay:z.object({
      author:z.string(),updated:z.iso.date(),description:z.string(),
      image:z.string(),keywords:z.array(z.string())
    }).optional()
  })
})
export const collections = {
  posts:articles('./src/posts'),
  english:articles('./src/posts/en')
}
