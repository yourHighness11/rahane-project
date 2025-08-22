import "dotenv/config";
import { connect } from "./db/connect";
import User from "./models/User";
import { hash } from "./utils/hash";

(async () => {
  await connect(process.env.MONGO_URI!);
  await User.deleteMany({});
  const users = await User.insertMany([
    {
      email: "admin@example.com",
      passwordHash: await hash("admin123"),
      role: "ADMIN",
    },
    {
      email: "editor@example.com",
      passwordHash: await hash("editor123"),
      role: "EDITOR",
    },
    {
      email: "viewer@example.com",
      passwordHash: await hash("viewer123"),
      role: "VIEWER",
    },
  ]);
  console.log(
    "Seeded users:",
    users.map((u) => ({ email: u.email, role: u.role }))
  );
  process.exit(0);
})();
