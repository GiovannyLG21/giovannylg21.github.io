import { z } from "astro/zod"
import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"

const projects = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: z.object({
        spot: z.number(),
        tag: z.object({
            rol: z.string(),
            year: z.string()
        }),
        images: z.string().array(),
        stack: z.string().array(),
        data: z.object({
            title: z.string(),
            repo: z.string(),
            demo: z.string(),
            labels: z.string().array()
        })
    })
})

export const collections = { projects }