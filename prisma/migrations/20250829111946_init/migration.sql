-- CreateEnum
CREATE TYPE "Role" AS ENUM ('INTERN', 'ENGINEER', 'ADMIN');

-- CreateTable
CREATE TABLE "Employee" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "role" "Role" NOT NULL,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Bank" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "logo" TEXT NOT NULL,
    "history" TEXT NOT NULL,
    "customer_base" INTEGER NOT NULL,
    "total_deposit" INTEGER NOT NULL,
    "total_asset" INTEGER NOT NULL,
    "paid_up_capital" INTEGER NOT NULL,
    "shareholder_number" INTEGER NOT NULL,
    "total_staff_number" INTEGER NOT NULL,
    "total_branch_number" INTEGER NOT NULL,
    "annual_performance" TEXT[],
    "websit_url" TEXT NOT NULL,
    "brand_color" TEXT NOT NULL,

    CONSTRAINT "Bank_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Bank_CEO" (
    "name" TEXT NOT NULL,
    "tittle" TEXT NOT NULL,
    "personal_photo" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Total_Data" (
    "bulk_deposit" INTEGER NOT NULL,
    "top_performer_bank" TEXT NOT NULL,
    "total_banks_tracked" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Employee_email_key" ON "Employee"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Bank_name_key" ON "Bank"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Bank_CEO_tittle_key" ON "Bank_CEO"("tittle");

-- CreateIndex
CREATE UNIQUE INDEX "Total_Data_top_performer_bank_key" ON "Total_Data"("top_performer_bank");
