import {z} from "zod"

const animeThemes = ["dbz", "onp"]
const animeTheme = z.object({
    id: z.int().brand<"AnimeThemeId">(),
    code: z.enum(animeThemes),
    name: z.string(),
    isActive: z.boolean()
})

export type AnimeTheme = z.infer<typeof animeTheme>