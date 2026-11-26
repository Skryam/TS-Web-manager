import { z } from 'zod';
export declare const createUserSchema: z.ZodObject<{
    firstName: z.ZodString;
    lastName: z.ZodString;
    email: z.ZodEmail;
    password: z.ZodString;
}, z.core.$strip>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
export declare const updateUserSchema: z.ZodObject<{
    firstName: z.ZodString;
    lastName: z.ZodString;
    email: z.ZodEmail;
}, z.core.$strip>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export declare const createUpdateUserPasswordSchema: z.ZodObject<{
    password: z.ZodString;
    newPassword: z.ZodString;
    confirmPassword: z.ZodString;
}, z.core.$strip>;
export type UpdateUserPasswordInput = z.infer<typeof createUpdateUserPasswordSchema>;
