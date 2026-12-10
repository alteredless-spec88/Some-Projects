/*
  Warnings:

  - Made the column `title` on table `Listing` required. This step will fail if there are existing NULL values in that column.
  - Made the column `description` on table `Listing` required. This step will fail if there are existing NULL values in that column.
  - Made the column `imageSrc` on table `Listing` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Listing" ALTER COLUMN "title" SET NOT NULL,
ALTER COLUMN "description" SET NOT NULL,
ALTER COLUMN "imageSrc" SET NOT NULL;
