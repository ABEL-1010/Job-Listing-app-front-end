-- CreateTable
CREATE TABLE "job_alert" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telegram" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "job_alert_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "job_alert_email_key" ON "job_alert"("email");
