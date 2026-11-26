"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTaskSchema = exports.createTaskSchema = void 0;
const zod_1 = require("zod");
exports.createTaskSchema = zod_1.z.object({
    name: zod_1.z.string()
        .min(2)
        .max(100),
    description: zod_1.z.string()
        .max(1000)
        .optional(),
    statusId: zod_1.z.string().transform((val) => Number(val)),
    executorId: zod_1.z.string()
        .optional()
        .transform((val) => (val === undefined || '' ? null : Number(val))),
    labels: zod_1.z.array(zod_1.z.string() || zod_1.z.number()).optional(),
});
exports.updateTaskSchema = exports.createTaskSchema.partial({ name: true });
//# sourceMappingURL=tasks.js.map