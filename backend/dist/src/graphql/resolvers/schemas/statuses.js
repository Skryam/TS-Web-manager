"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateStatusSchema = exports.createStatusSchema = void 0;
const zod_1 = require("zod");
exports.createStatusSchema = zod_1.z.object({
    name: zod_1.z.string()
        .min(2)
        .max(100),
});
exports.updateStatusSchema = exports.createStatusSchema.partial();
//# sourceMappingURL=statuses.js.map