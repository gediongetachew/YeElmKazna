/*
  Warnings:

  - You are about to drop the column `name` on the `Kazna` table. All the data in the column will be lost.
  - Added the required column `answer` to the `Kazna` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `Kazna` table without a default value. This is not possible if the table is not empty.
  - Added the required column `question` to the `Kazna` table without a default value. This is not possible if the table is not empty.
  - Added the required column `source` to the `Kazna` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Kazna` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
CREATE SEQUENCE kazna_id_seq;
ALTER TABLE "Kazna" DROP COLUMN "name",
ADD COLUMN     "answer" TEXT NOT NULL,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "question" TEXT NOT NULL,
ADD COLUMN     "source" TEXT NOT NULL,
ADD COLUMN     "tags" JSONB[],
ADD COLUMN     "title" TEXT NOT NULL,
ALTER COLUMN "id" SET DEFAULT nextval('kazna_id_seq');
ALTER SEQUENCE kazna_id_seq OWNED BY "Kazna"."id";
