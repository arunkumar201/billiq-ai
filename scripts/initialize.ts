import { execSync } from 'node:child_process';
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

interface InitOptions {
  name?: string;
  disableGit?: boolean;
  skipDatabase?: boolean;
}

const execSyncOpts: { stdio: 'inherit'; encoding: 'utf-8' } = {
  stdio: 'inherit',
  encoding: 'utf-8',
};

/**
 * Execute a shell command synchronously
 */
const exec = (command: string): void => {
  try {
    execSync(command, execSyncOpts);
  } catch (error) {
    console.error(`Failed to execute command: ${command}`);
    throw error;
  }
};

/**
 * Setup environment variables by copying example files
 */
const setupEnvironmentVariables = async (): Promise<void> => {
  const files = [
    {
      source: '.env.production',
      target: '.env.local',
    },
    {
      source: '..env.production',
      target: join('apps', 'web', '.env.local'),
    },
    {
      source: '.env.production',
      target: join('packages', 'database', '.env'),
    },
  ];

  for (const { source, target } of files) {
    try {
      await copyFile(source, target);
      console.log(`✅ Created ${target}`);
    } catch (err) {
      const error = err instanceof Error ? err.message : String(err);
      console.warn(`⚠️ Failed to copy ${source} to ${target}: ${error}`);
    }
  }
};

/**
 * Install project dependencies
 */
const installDependencies = async (): Promise<void> => {
  try {
    exec('pnpm install');
    console.log('✅ Dependencies installed');
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    console.error(`Failed to install dependencies: ${error}`);
    throw err;
  }
};

/**
 * Update package.json with project name
 */
const updatePackageJson = async (name: string): Promise<void> => {
  try {
    const packageJsonPath = 'package.json';
    const packageJsonFile = await readFile(packageJsonPath, 'utf8');
    const packageJson = JSON.parse(packageJsonFile);

    packageJson.name = name;

    const newPackageJson = JSON.stringify(packageJson, null, 2);
    await writeFile(packageJsonPath, `${newPackageJson}\n`);
    console.log('✅ Updated package.json');
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    console.error(`Failed to update package.json: ${error}`);
    throw err;
  }
};

/**
 * Setup database with Prisma
 */
const setupDatabase = async (): Promise<void> => {
  try {
    // Generate Prisma Client
    console.log('📦 Generating Prisma Client...');
    exec('pnpm --filter @repo/database exec prisma generate');

    // Run database migrations
    console.log('🔄 Running database migrations...');
    exec('pnpm --filter @repo/database exec prisma migrate deploy');

    console.log('✅ Database setup completed');
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    console.error(`Failed to setup database: ${error}`);
    throw err;
  }
};

/**
 * Initialize the project
 */
export const initialize = async (options: InitOptions = {}): Promise<void> => {
  try {
    console.log('🚀 Initializing project...');

    const projectName = options.name || 'billiq-ai';

    // Update package.json
    await updatePackageJson(projectName);

    // Setup environment variables
    await setupEnvironmentVariables();

    // Install dependencies
    await installDependencies();

    // Setup database unless explicitly skipped
    if (!options.skipDatabase) {
      await setupDatabase();
    }

    console.log('\n✨ Project initialized successfully!');
    console.log('\nNext steps:');
    console.log('1. Review and update the environment variables in .env files');
    console.log('   - Update DATABASE_URL in packages/database/.env');
    console.log('   - Update authentication credentials in packages/database/.env');
    console.log('2. Run `pnpm dev` to start the development server');
    console.log('3. Visit http://localhost:3000 to see your app\n');
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    console.error('❌ Failed to initialize project:', error);
    process.exit(1);
  }
};

setupEnvironmentVariables();
