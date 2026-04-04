import "dotenv/config.js";
import mongoose from "mongoose";
import { Record } from "./src/models/recordmodel.js";
import { User } from "./src/models/usermodel.js";

const categoryconfig = [
  {
    category: "salary",
    type: "income",
    notes: ["monthly salary", "bonus salary"],
  },
  {
    category: "freelance",
    type: "income",
    notes: ["client payment", "project income"],
  },
  { category: "food", type: "expense", notes: ["groceries", "restaurant"] },
  { category: "transport", type: "expense", notes: ["fuel", "bus ticket"] },
];

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomAmount = () => Math.floor(Math.random() * 5000) + 500;

const getRandomDate = () => {
  const start = new Date(2026, 0, 1);
  const end = new Date();
  return new Date(
    start.getTime() + Math.random() * (end.getDate() - start.getDate()),
  );
};
const seedRecords = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to DB");
    const users = await User.find();
    if (users.length === 0) {
      console.log("No users, run seedUsers first");
      process.exit(1);
    }
    const records = [];
    const uniqueSet = new Set();

    while (records.length < 20) {
      const config = getRandomItem(categoryconfig);
      const randomUser = getRandomItem(users);
      const amount = getRandomAmount();
      const note = getRandomItem(config.notes);
      const date = getRandomDate();

      const key = `${config.category}-${config.type}-${note}-${date.toISOString()}-${randomUser._id}`;
      if (!uniqueSet.has(key)) {
        uniqueSet.add(key);
        records.push({
          amount,
          type: config.type,
          category: config.category,
          date,
          note,
          user: randomUser._id,
        });
      }
    }
    try {
      await Record.insertMany(records, { ordered: false });
      console.log("Records inserted successfully without duplicates");
      await mongoose.disconnect();
      process.exit(0);
    } catch (error) {
      if (error.code === 11000) {
        console.log("Duplicates records skipped");
      } else {
        console.log("Insert error", error.message);
      }
    }
    console.log(`total attempts inserts ${records.length}`);
    process.exit(1);
  } catch (error) {
    console.log("Seed script failed", error.message);
    process.exit(1);
  }
};
seedRecords();
