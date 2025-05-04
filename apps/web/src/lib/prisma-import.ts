/**
 * This is a dummy file to help Next.js trace Prisma engine dependencies.
 * It ensures that the Prisma query engine is included in the build output.
 *
 * DO NOT DELETE THIS FILE OR IMPORT IT ANYWHERE.
 * It's only purpose is to make Next.js aware of Prisma engine dependencies.
 */

// Import path to node_modules Prisma, forcing Next.js to include it
import path from 'node:path';
// We need to reference the actual path to the query engine
const prismaClientPath = require.resolve('@prisma/client');
const prismaEnginePath = path.join(path.dirname(prismaClientPath), '..', '.prisma/client');

// Export as unused variable to ensure it's not tree-shaken
export const __PRISMA_ENGINE_PATH__ = prismaEnginePath;
