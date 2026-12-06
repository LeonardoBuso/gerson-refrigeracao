import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: 'Serviços realizados',
      schema: defaultSchema.extend({
        image: fields.image(),
        altText: fields.text(),
        photos: z.array(z.object({
          image: fields.image(),
          altText: fields.text(),
        })).default([]),
      }),
    }),
  },
})
