-- CreateEnum
CREATE TYPE "Genre" AS ENUM ('Adventure', 'Horror', 'Action', 'Drama');

-- CreateTable
CREATE TABLE "Book" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "stock" INTEGER NOT NULL,
    "genre" TEXT[],

    CONSTRAINT "Book_pkey" PRIMARY KEY ("id")
);
