/*
  Warnings:

  - You are about to drop the column `jobRole` on the `Resume` table. All the data in the column will be lost.
  - Added the required column `role` to the `Resume` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Resume" DROP COLUMN "jobRole",
ADD COLUMN     "role" TEXT NOT NULL,
ALTER COLUMN "resumeText" DROP NOT NULL;
