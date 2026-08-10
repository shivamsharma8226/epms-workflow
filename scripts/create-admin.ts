/**
 * Run this once to create your own login:
 *   npm run seed:admin -- your@email.com yourPassword "Your Name"
 */
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/User";

async function main() {
  const [, , email, password, name] = process.argv;

  if (!email || !password) {
    console.error("Usage: npm run seed:admin -- your@email.com yourPassword \"Your Name\"");
    process.exit(1);
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI missing in .env.local / .env");
    process.exit(1);
  }

  await mongoose.connect(uri);

  const passwordHash = await bcrypt.hash(password, 10);

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    existing.passwordHash = passwordHash;
    if (name) existing.name = name;
    await existing.save();
    console.log(`Updated existing admin login for ${email}`);
  } else {
    await User.create({ email: email.toLowerCase(), passwordHash, name });
    console.log(`Created admin login for ${email}`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
