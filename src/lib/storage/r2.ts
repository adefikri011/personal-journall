import "server-only";
import { S3Client } from "@aws-sdk/client-s3";

export class R2StorageConfigurationError extends Error {
  constructor(readonly missingVariables: string[]) {
    super(`Konfigurasi R2 belum lengkap: ${missingVariables.join(", ")}.`);
    this.name = "R2StorageConfigurationError";
  }
}

let client: S3Client | undefined;

export function getR2Storage() {
  const variables = {
    R2_ACCOUNT_ID: process.env.R2_ACCOUNT_ID,
    R2_ACCESS_KEY_ID: process.env.R2_ACCESS_KEY_ID,
    R2_SECRET_ACCESS_KEY: process.env.R2_SECRET_ACCESS_KEY,
    R2_BUCKET_NAME: process.env.R2_BUCKET_NAME,
  };
  const missingVariables = Object.entries(variables)
    .filter(([, value]) => !value?.trim())
    .map(([name]) => name);

  if (missingVariables.length > 0) {
    throw new R2StorageConfigurationError(missingVariables);
  }

  const accountId = variables.R2_ACCOUNT_ID!.trim();
  if (!/^[a-f0-9]{32}$/i.test(accountId)) {
    throw new Error("R2_ACCOUNT_ID harus berupa ID akun Cloudflare yang valid.");
  }

  client ??= new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: variables.R2_ACCESS_KEY_ID!.trim(),
      secretAccessKey: variables.R2_SECRET_ACCESS_KEY!.trim(),
    },
  });

  return {
    client,
    bucket: variables.R2_BUCKET_NAME!.trim(),
  };
}
