-- AlterTable
ALTER TABLE "session" ALTER COLUMN "termsAccepted" DROP DEFAULT;

-- AlterTable
ALTER TABLE "user" ALTER COLUMN "termsAccepted" DROP NOT NULL;
