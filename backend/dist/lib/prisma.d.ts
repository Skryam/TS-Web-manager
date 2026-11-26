import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client';
export declare const getPrisma: () => PrismaClient<import("../generated/prisma").Prisma.PrismaClientOptions, never, import("../generated/prisma/runtime/client").DefaultArgs>;
