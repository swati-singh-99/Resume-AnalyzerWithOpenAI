-- CreateTable
CREATE TABLE "Resume" (
    "id" TEXT NOT NULL,
    "jobRole" TEXT NOT NULL,
    "resumeText" TEXT NOT NULL,
    "atsScore" INTEGER NOT NULL,
    "strengths" TEXT[],
    "weaknesses" TEXT[],
    "improvements" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Resume_pkey" PRIMARY KEY ("id")
);
