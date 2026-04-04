import mongoose from "mongoose";
import "dotenv/config";
import { User } from "./src/models/usermodel.js";
import bcrypt from "bcryptjs";

const roles = ["viewer", "analyst", "admin"];
const statuses = ["Active", "Inactive"];
const names = ["john", "alice", "bob", "david", "emma", "chris", "sophia"];

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const getEmail = (name) => {
  const num = Math.floor(Math.random() * 1000);
  return `${name}${num}@gmail.com`;
};

const getRandomPassword = () => {
  const char = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
  let password = "";

  for (let i = 0; i < 8; i++) {
    password += char[Math.floor(Math.random() * char.length)];
  }
  return password;
};
const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to DB");
    const users = [];
    const emailSet = new Set();
    for (let i = 0; i < 10; i++) {
      const name = getRandomItem(names);
      let email;
      do {
        email = getEmail(name);
      } while (emailSet.has(email));

      emailSet.add(email);
      const role = getRandomItem(roles);
      const status = getRandomItem(statuses);
      const plainPassword = getRandomPassword();
      const hashedPassword = await bcrypt.hash(plainPassword, 10);

      users.push({
        name,
        email,
        password: hashedPassword,
        role,
        status,
      });
      console.log(
        `User Created → Email: ${email} | Password: ${plainPassword} | Role: ${role} | Status: ${status}`,
      );
    }
    try {
      await User.insertMany(users, { ordered: false });
      console.log("Users inserted successfully");
      await mongoose.disconnect();
      process.exit(0);
    } catch (error) {
      if (error.code === 11000) {
        console.log("Duplicate users skipped (DB level)");
      } else {
        console.error("Insert error:", error.message);
      }
    }
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
seedUsers();
