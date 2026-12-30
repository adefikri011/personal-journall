import { neon } from "@neondatabase/serverless";
import { hashPassword } from "better-auth/crypto";
import { randomUUID } from "node:crypto";

const databaseUrl = process.env.DATABASE_URL;
const ownerEmail = process.env.JOURNAL_OWNER_EMAIL?.trim().toLowerCase();
const ownerPassword = process.env.JOURNAL_OWNER_PASSWORD;

if (!databaseUrl) throw new Error("DATABASE_URL wajib disetel.");
if (!ownerEmail) throw new Error("JOURNAL_OWNER_EMAIL wajib disetel.");
if (!ownerPassword || ownerPassword.length < 12) {
  throw new Error("JOURNAL_OWNER_PASSWORD wajib panjang minimal 12 karakter.");
}

const sql = neon(databaseUrl);
const passwordHash = await hashPassword(ownerPassword);
const now = new Date();

const existing = await sql`
  SELECT id
  FROM "user"
  WHERE lower(email) = ${ownerEmail}
  LIMIT 1
`;

const ownerId = existing[0]?.id ?? randomUUID();

await sql`
  INSERT INTO "user" (
    id,
    name,
    email,
    email_verified,
    image,
    created_at,
    updated_at
  )
  VALUES (
    ${ownerId},
    ${"Ade Fikri A.A"},
    ${ownerEmail},
    ${true},
    ${null},
    ${now},
    ${now}
  )
  ON CONFLICT (email) DO UPDATE SET
    name = EXCLUDED.name,
    email_verified = EXCLUDED.email_verified,
    updated_at = EXCLUDED.updated_at
`;

await sql`
  DELETE FROM account
  WHERE user_id = ${ownerId}
    AND provider_id = ${"credential"}
`;

await sql`
  INSERT INTO account (
    id,
    account_id,
    provider_id,
    user_id,
    access_token,
    refresh_token,
    id_token,
    access_token_expires_at,
    refresh_token_expires_at,
    scope,
    password,
    created_at,
    updated_at
  )
  VALUES (
    ${randomUUID()},
    ${ownerId},
    ${"credential"},
    ${ownerId},
    ${null},
    ${null},
    ${null},
    ${null},
    ${null},
    ${null},
    ${passwordHash},
    ${now},
    ${now}
  )
`;

console.log("Owner account provisioned.");
