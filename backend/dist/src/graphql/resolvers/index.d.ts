import { ResolverFn } from '../resolversTypes';
export interface Resolvers {
    [key: string]: any;
    Query?: Record<string, ResolverFn>;
    Mutation?: Record<string, ResolverFn>;
}
export declare const getResolvers: () => Resolvers;
