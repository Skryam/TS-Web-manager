"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getResolvers = void 0;
const users_1 = require("./users");
const tasks_1 = require("./tasks");
const statuses_1 = require("./statuses");
const labels_1 = require("./labels");
const getResolvers = () => {
    const controllers = [
        users_1.userResolver,
        tasks_1.taskResolver,
        statuses_1.statusResolver,
        labels_1.labelResolver,
    ];
    return controllers.reduce((acc, controller) => {
        acc.Query = { ...acc.Query, ...controller.Query };
        acc.Mutation = { ...acc.Mutation, ...controller.Mutation };
        return acc;
    }, { Query: {}, Mutation: {} });
};
exports.getResolvers = getResolvers;
//# sourceMappingURL=index.js.map