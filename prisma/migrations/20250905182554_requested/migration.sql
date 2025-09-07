-- CreateTable
CREATE TABLE "RequestedFatwas" (
    "id" SERIAL NOT NULL,
    "question" TEXT NOT NULL,
    "category" TEXT NOT NULL,

    CONSTRAINT "RequestedFatwas_pkey" PRIMARY KEY ("id")
);
