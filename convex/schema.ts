import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  products: defineTable({
    title: v.string(),
    imageId: v.string(),
    price: v.number(),
  }),
  todos: defineTable({
    text: v.string(),
    completed: v.boolean(),
  }),
  notes: defineTable({
    title: v.string(),
    content: v.string(), 
    lastModified: v.number(),
  }).index('by_last_modified', ['lastModified']),
})
