import { z } from 'zod';
export declare const createStatusSchema: z.ZodObject<{
    name: z.ZodString;
}, z.core.$strip>;
export type CreateStatusInput = z.infer<typeof createStatusSchema>;
export declare const updateStatusSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type UpdateStatusInput = z.infer<typeof updateStatusSchema>;
