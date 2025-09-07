/*
  Warnings:

  - Added the required column `category` to the `Kazna` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Kazna" ADD COLUMN     "category" TEXT NOT NULL;
