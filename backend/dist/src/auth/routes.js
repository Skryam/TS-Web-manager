"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const prisma_1 = require("../../lib/prisma");
const secure_1 = __importDefault(require("../../lib/secure"));
const users_1 = require("../graphql/resolvers/schemas/users");
const AppErrorCodes_1 = require("../enums/AppErrorCodes");
const RestException_1 = require("../exceptions/rest/RestException");
const AlreadyExistsError_1 = require("../exceptions/rest/AlreadyExistsError");
const LoginFailed_1 = require("../exceptions/rest/LoginFailed");
const NotFoundError_1 = require("../exceptions/rest/NotFoundError");
const UnauthorizedError_1 = require("../exceptions/rest/UnauthorizedError");
const InvalidCurrentPassword_1 = require("../exceptions/rest/InvalidCurrentPassword");
const routerErrorsHandler_1 = require("../utils/routerErrorsHandler");
const passport_1 = __importDefault(require("./passport"));
const router = express_1.default.Router();
router.use(express_1.default.json());
const prisma = (0, prisma_1.getPrisma)();
router.post('/signup', (0, routerErrorsHandler_1.asyncHandler)(async (req, res, next) => {
    const validated = users_1.createUserSchema.parse(req.body);
    const existing = await prisma.user.findUnique({
        where: { email: validated.email },
    });
    if (existing) {
        throw new AlreadyExistsError_1.AlreadyExistsError();
    }
    const passwordDigest = (0, secure_1.default)(validated.password);
    const user = await prisma.user.create({
        data: {
            firstName: validated.firstName,
            lastName: validated.lastName,
            email: validated.email,
            passwordDigest,
        },
    });
    req.login(user, (err) => {
        if (err) {
            throw new LoginFailed_1.LoginFailed();
        }
        res.locals.data = { id: user.id, email: user.email };
        next();
    });
}));
router.post('/login', passport_1.default.authenticate('local', { session: true }), (0, routerErrorsHandler_1.asyncHandler)(async (req, res, next) => {
    const user = req.user;
    if (user) {
        res.locals.data = { id: user.id, email: user.email };
        return next();
    }
    throw new NotFoundError_1.NotFoundError();
}));
router.post('/logout', (0, routerErrorsHandler_1.asyncHandler)(async (req, res, next) => {
    req.logout(() => {
        res.locals.isValid = true;
        next();
    });
}));
router.patch('/users/:id/password', (0, routerErrorsHandler_1.asyncHandler)(async (req, res, next) => {
    const currentUser = req.user;
    if (!req.isAuthenticated() || currentUser.id !== Number(req.params.id)) {
        throw new UnauthorizedError_1.UnauthorizedError();
    }
    const validated = users_1.createUpdateUserPasswordSchema.parse(req.body);
    const user = await prisma.user.findUnique({
        where: { id: currentUser.id },
    });
    if (!user) {
        throw new NotFoundError_1.NotFoundError();
    }
    if ((0, secure_1.default)(validated.password) !== user.passwordDigest) {
        throw new InvalidCurrentPassword_1.InvalidCurrentPassword();
    }
    const passwordDigest = (0, secure_1.default)(validated.newPassword);
    await prisma.user.update({
        where: { id: user.id },
        data: { passwordDigest },
    });
    res.locals = { ok: true };
    next();
}));
router.use((err, req, res, _) => {
    if (err instanceof RestException_1.RestException) {
        return res.status(err.httpCode).json({ error: err.code });
    }
    console.error(err);
    return res.status(500).json({ error: AppErrorCodes_1.AppErrorCodes.INTERNAL_ERROR });
});
router.use((_, res, next) => {
    if (res.headersSent) {
        return;
    }
    if (res.locals.handled) {
        if (res.locals.data === undefined) {
            return res.status(res.locals.statusCode || 204).end();
        }
        return res
            .status(res.locals.statusCode || 200)
            .json(res.locals.data);
    }
    next();
});
router.use((req, res) => {
    if (res.headersSent) {
        return;
    }
    res.status(404).json({ error: AppErrorCodes_1.AppErrorCodes.NOT_FOUND });
});
exports.default = router;
//# sourceMappingURL=routes.js.map