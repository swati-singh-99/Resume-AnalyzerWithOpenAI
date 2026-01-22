-- AlterTable
ALTER TABLE "Resume" ADD COLUMN     "jdMatchScore" INTEGER,
ADD COLUMN     "matchedKeywords" TEXT[],
ADD COLUMN     "matchedSkills" TEXT[],
ADD COLUMN     "missingKeywords" TEXT[];
