import { GraphQLError, GraphQLFormattedError } from 'graphql';
export declare const formatServerError: (_: GraphQLFormattedError, rawError: unknown) => GraphQLError;
