// Creates or updates an admin account.
// Preferred: set ADMIN_EMAIL and ADMIN_PASSWORD in .env, then run: npm run seed:admin
// Alternative: npm run seed:admin -- <email> <password> (the password then ends up in shell history)
import "dotenv/config";
import { hashPassword } from "../src/lib/auth-core";
import { db } from "../src/lib/db";
import { isValidEmail, MIN_PASSWORD_LENGTH, normalizeEmail } from "../src/lib/validation";

async function main() {
  const [, , argEmail, argPassword] = process.argv;
  const rawEmail = argEmail ?? process.env.ADMIN_EMAIL ?? "";
  const password = argPassword ?? process.env.ADMIN_PASSWORD ?? "";
  if (!rawEmail.trim() || !password) {
    console.error("Isi ADMIN_EMAIL dan ADMIN_PASSWORD di .env, lalu jalankan: npm run seed:admin");
    process.exit(1);
  }

  const email = normalizeEmail(rawEmail);
  if (!isValidEmail(email)) {
    console.error("Format email tidak valid.");
    process.exit(1);
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    console.error(`Password minimal ${MIN_PASSWORD_LENGTH} karakter.`);
    process.exit(1);
  }

  const passwordHash = await hashPassword(password);
  const user = await db.user.upsert({
    where: { email },
    update: { role: "admin", passwordHash },
    create: { email, passwordHash, role: "admin" },
    select: { id: true, email: true, role: true },
  });

  console.log(`Akun admin siap: ${user.email} (role=${user.role})`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
