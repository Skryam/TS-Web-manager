"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_1 = __importDefault(require("node:http"));
const express_1 = __importDefault(require("express"));
const server_1 = require("@apollo/server");
const cors_1 = __importDefault(require("cors"));
const express_session_1 = __importDefault(require("express-session"));
const setupGraphql_1 = __importDefault(require("./graphql/setupGraphql"));
const passport_1 = __importDefault(require("./auth/passport"));
const typeDefs_1 = __importDefault(require("./graphql/typeDefs"));
const index_1 = require("./graphql/resolvers/index");
const routes_1 = __importDefault(require("./auth/routes"));
const formatServerError_1 = require("./graphql/formatServerError/formatServerError");
const app = (0, express_1.default)();
const httpServer = node_http_1.default.createServer(app);
const resolvers = (0, index_1.getResolvers)();
app.use(express_1.default.json());
const server = new server_1.ApolloServer({
    typeDefs: typeDefs_1.default,
    resolvers,
    includeStacktraceInErrorResponses: false,
    formatError: formatServerError_1.formatServerError,
});
const main = async () => {
    app.use((0, cors_1.default)({
        origin: process.env.FRONTEND_URL,
        credentials: true,
    }));
    app.use((0, express_session_1.default)({
        secret: process.env.SESSION_KEY,
        resave: false,
        saveUninitialized: false,
        cookie: { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 },
    }));
    app.use(passport_1.default.initialize());
    app.use(passport_1.default.session());
    app.use('/auth', routes_1.default);
    await server.start();
    (0, setupGraphql_1.default)(app, server);
    const PORT = 4000;
    httpServer.listen(PORT, () => {
        console.log('Server ready at:');
        console.log(`   Main page: http://localhost:${PORT}/`);
        console.log(`   GraphQL:   http://localhost:${PORT}/graphql`);
    });
};
main().catch(console.error);
//# sourceMappingURL=index.js.map