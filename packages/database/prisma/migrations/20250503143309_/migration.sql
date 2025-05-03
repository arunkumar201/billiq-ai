-- AlterTable
ALTER TABLE "session" ALTER COLUMN "termsAccepted" DROP NOT NULL,
ALTER COLUMN "termsAccepted" SET DEFAULT false;
