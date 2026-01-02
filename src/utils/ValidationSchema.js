import { z } from 'zod';

export const CommandSchema = z.object({
    category: z.string().optional(),
    developerOnly: z.boolean().optional().default(false),
    data: z.any().refine((val) => val && (val.name || val.toJSON?.().name), {
        message: "La commande doit posséder une propriété 'name'."
    }),
    run: z.function(),
    messageRun: z.function().optional(), 
});

export const EventSchema = z.object({
    name: z.string(),
    once: z.boolean().optional().default(false),
    run: z.function(),
});

export const ComponentSchema = z.object({
    customId: z.string(),
    run: z.function(),
});