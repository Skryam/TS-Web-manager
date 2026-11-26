import { z } from 'zod';
export declare const createTaskSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    statusId: z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>;
    executorId: z.ZodPipe<z.ZodOptional<z.ZodString>, z.ZodTransform<number | null, string | undefined>>;
    labels: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export declare const updateTaskSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    statusId: z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>;
    executorId: z.ZodPipe<z.ZodOptional<z.ZodString>, z.ZodTransform<number | null, string | undefined>>;
    labels: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
