"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateLabelSchema = exports.createLabelSchema = void 0;
const zod_1 = require("zod");
exports.createLabelSchema = zod_1.z.object({
    name: zod_1.z.string()
        .min(2)
        .max(100),
});
exports.updateLabelSchema = exports.createLabelSchema.partial();
//# sourceMappingURL=labels.js.map