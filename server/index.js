import express from 'express';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

dotenv.config(); // .env should be in project root

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Get all skills
app.get("/", async (req, res) => {
  try {
    const skills = await prisma.skills.findMany(); // Use Prisma model name
    res.json(skills);  
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database query failed" });
  }
});
// Get all skills
app.get("/categories", async (req, res) => {
  try {
    const skills = await prisma.certificatecategories.findMany(); // Use Prisma model name
    res.json(skills);  
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database query failed" });
  }
});

// Get all skills
app.get("/certificates", async (req, res) => {
  try {
    const skills = await prisma.certificates.findMany(); // Use Prisma model name
    res.json(skills);  
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database query failed" });
  }
});


app.listen(port, () => {
  console.log(`App running on port http://localhost:${port}.`);
});
