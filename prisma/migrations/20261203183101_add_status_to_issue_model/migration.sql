-- CreateEnum
CREATE TYPE "taskStatus" AS ENUM ('pending', 'onging', 'done');

-- AlterTable
ALTER TABLE "Issue" ADD COLUMN     "status" "taskStatus" NOT NULL DEFAULT 'pending';
