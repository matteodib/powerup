import { animeThemeEnum } from "@/enums/anime-theme.enum"
import {z} from "zod"

const animeTheme = z.object({
    id: z.int(),
    code: z.enum(animeThemeEnum),
    name: z.string(),
    isActive: z.boolean()
})

export type AnimeTheme = z.infer<typeof animeTheme>