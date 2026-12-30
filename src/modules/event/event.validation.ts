import { z } from "zod";

export const createEventSchema = z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    category: z.string().min(1),
    date: z.coerce.date(),
    location: z.string().min(1),
    total_seats: z.number().int().positive(),
    price: z.number().min(0),
});