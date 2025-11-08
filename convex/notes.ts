import { mutation, query } from './_generated/server'
import { v } from 'convex/values'

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query('notes')
      .withIndex('by_last_modified')
      .order('desc')
      .collect()
  },
})

export const get = query({
  args: { id: v.id('notes') },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id)
  },
})

export const create = mutation({
  args: {
    title: v.string(),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert('notes', {
      title: args.title,
      content: args.content,
      lastModified: Date.now(),
    })
  },
})

export const update = mutation({
  args: {
    id: v.id('notes'),
    title: v.optional(v.string()),
    content: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const updates: any = { lastModified: Date.now() }
    if (args.title !== undefined) updates.title = args.title
    if (args.content !== undefined) updates.content = args.content
    
    return await ctx.db.patch(args.id, updates)
  },
})

export const remove = mutation({
  args: { id: v.id('notes') },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.id)
  },
})

