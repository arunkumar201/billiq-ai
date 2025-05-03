/*
  Warnings:

  - Added the required column `firstName` to the `session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `termsAccepted` to the `session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstName` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `user` table without a default value. This is not possible if the table is not empty.
  - Added the required column `termsAccepted` to the `user` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "session" ADD COLUMN     "firstName" TEXT NOT NULL,
ADD COLUMN     "lastName" TEXT NOT NULL,
ADD COLUMN     "termsAccepted" BOOLEAN NOT NULL;

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "firstName" TEXT NOT NULL,
ADD COLUMN     "lastName" TEXT NOT NULL,
ADD COLUMN     "termsAccepted" BOOLEAN NOT NULL;
