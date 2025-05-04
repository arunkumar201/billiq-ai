import { db } from '@billiq/database';
// Import the engine path reference to ensure Next.js includes it in the build
import { __PRISMA_ENGINE_PATH__ } from './prisma-import';

// Log the engine path during initialization for debugging purposes
if (process.env.NODE_ENV === 'development') {
  console.log('Prisma engine path:', __PRISMA_ENGINE_PATH__);
}

// Function to handle database connections with proper error handling
export async function withPrisma<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  try {
    // Execute the provided function with the database connection
    return await fn();
  } catch (error) {
    // Handle Prisma initialization errors that can happen in serverless environments
    if (error instanceof Error && error.name === 'PrismaClientInitializationError' && retries > 0) {
      console.warn(
        `PrismaClientInitializationError occurred. Retrying... (${retries} attempts left)`,
      );

      // Small delay before retry to prevent immediate failure
      await new Promise((resolve) => setTimeout(resolve, 50));

      return withPrisma(fn, retries - 1);
    }

    // Re-throw any other errors
    throw error;
  }
}

// Export the db instance for direct access when needed
export { db };
