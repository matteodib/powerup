import { z } from "zod";

const userSchema = z.object({
    id: z.int().default(1),
    name: z.string(),
    lastLoginDay: z.int()
})

export type User = z.infer<typeof userSchema>