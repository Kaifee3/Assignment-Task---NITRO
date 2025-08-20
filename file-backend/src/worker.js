import { Worker } from "bullmq";
import dotenv from "dotenv";

dotenv.config();

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

const worker = new Worker(
  "fileQueue",
  async (job) => {
    console.log(` Worker processing job: ${job.id}`);
    
    await new Promise((resolve) => setTimeout(resolve, 3000));
    return { status: "done" };
  },
  { connection: { url: REDIS_URL } }
);

worker.on("completed", (job) => {
  console.log(` Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job.id} failed:`, err);
});
