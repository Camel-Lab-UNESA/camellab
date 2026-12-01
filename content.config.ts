import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { VISIBILITIES } from './shared/utils/visibility.ts'

// `minutes` is filled in at build time by the content:file:afterParse hook in nuxt.config.ts.
const post = z.object({
  date: z.date(),
  author: z.string(),
  minutes: z.number().default(1),
  // Enforced in server/api/posts; see server/utils/content.ts for why pages never query these collections directly.
  visibility: z.enum(VISIBILITIES).default('public')
})

const text = z.object({ en: z.string(), id: z.string() })

export default defineContentConfig({
  collections: {
    // One file per language: about/en.md and about/id.md feed the landing page.
    about: defineCollection({
      type: 'page',
      source: 'about/*.md',
      schema: z.object({ tagline: z.string() })
    }),
    team: defineCollection({
      type: 'data',
      source: 'team.yml',
      schema: z.object({
        lead: z.object({ name: z.string(), degrees: z.string(), role: text }),
        coordinators: z.array(z.object({ name: z.string(), role: text })),
        clusters: z.array(z.object({
          name: z.string(),
          lead: z.string(),
          members: z.array(z.string()),
          topics: z.object({ en: z.array(z.string()), id: z.array(z.string()) }),
          about: text
        }))
      })
    }),
    news: defineCollection({ type: 'page', source: 'news/*.md', schema: post }),
    articles: defineCollection({ type: 'page', source: 'articles/*.md', schema: post })
  }
})
