"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUpdateUserPasswordSchema = exports.updateUserSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
exports.createUserSchema = zod_1.z.object({
    firstName: zod_1.z.string()
        .min(2)
        .max(50)
        .regex(/^[a-zA-Zа-яА-ЯёЁ\-'\s]+$/),
    lastName: zod_1.z.string()
        .min(2)
        .max(50)
        .regex(/^[a-zA-Zа-яА-ЯёЁ\-'\s]+$/),
    email: zod_1.z.email()
        .max(255)
        .toLowerCase(),
    password: zod_1.z.string()
        .min(8)
        .max(100)
        .regex(/[A-Z]/)
        .regex(/[a-z]/)
        .regex(/[0-9]/),
});
exports.updateUserSchema = exports.createUserSchema.omit({ password: true });
exports.createUpdateUserPasswordSchema = zod_1.z.object({
    password: zod_1.z.string().min(8).max(100).regex(/[A-Z]/).regex(/[a-z]/).regex(/[0-9]/),
    newPassword: zod_1.z.string().min(8).max(100).regex(/[A-Z]/).regex(/[a-z]/).regex(/[0-9]/),
    confirmPassword: zod_1.z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
    path: ['confirmPassword'],
});
//# sourceMappingURL=users.js.map