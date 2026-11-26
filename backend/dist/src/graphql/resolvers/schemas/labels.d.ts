import { z } from 'zod';
export declare const createLabelSchema: z.ZodObject<{
    name: z.ZodString;
}, z.core.$strip>;
export type CreateLabelInput = z.infer<typeof createLabelSchema>;
export declare const updateLabelSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type UpdateLabelInput = z.infer<typeof updateLabelSchema>;
