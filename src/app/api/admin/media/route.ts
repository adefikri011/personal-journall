import { randomUUID } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { isTrustedRequestOrigin } from "@/lib/api-origin";
import { getOwnerSession } from "@/lib/admin-auth";
import {
  getMediaFileRule,
  sanitizeMediaFileName,
} from "@/lib/media-policy";
import { db } from "@/lib/db";
import { mediaAssets } from "@/lib/db/schema";
import {
  getR2Storage,
  R2StorageConfigurationError,
} from "@/lib/storage/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requestSchema = z
  .object({
    fileName: z.string().trim().min(1).max(255),
    mimeType: z.string().max(100),
    fileSize: z.number().int().positive().max(100 * 1024 * 1024),
  })
  .strict();

export async function POST(request: Request) {
  if (!isTrustedRequestOrigin(request)) {
    return Response.json({ error: "Permintaan tidak diizinkan." }, { status: 403 });
  }

  const owner = await getOwnerSession();
  if (!owner) {
    return Response.json({ error: "Sesi admin diperlukan." }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Data unggahan tidak terbaca." }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ error: "Informasi file tidak valid." }, { status: 400 });
  }

  const fileName = sanitizeMediaFileName(parsed.data.fileName);
  const rule = getMediaFileRule(fileName, parsed.data.mimeType);
  if (!fileName || !rule || parsed.data.fileSize > rule.maxBytes) {
    return Response.json(
      { error: "Jenis file atau ukuran tidak didukung." },
      { status: 400 },
    );
  }

  let storage: ReturnType<typeof getR2Storage>;
  try {
    storage = getR2Storage();
  } catch (error) {
    if (error instanceof R2StorageConfigurationError) {
      return Response.json(
        {
          error: "Penyimpanan media belum dikonfigurasi.",
          missingVariables: error.missingVariables,
        },
        { status: 503 },
      );
    }

    console.error("Konfigurasi R2 tidak valid.", error);
    return Response.json({ error: "Penyimpanan media tidak tersedia." }, { status: 503 });
  }

  const id = randomUUID();
  const extension = fileName.slice(fileName.lastIndexOf(".")).toLowerCase();
  const objectKey = `journal-media/${randomUUID()}${extension}`;

  try {
    await db.insert(mediaAssets).values({
      id,
      ownerId: owner.id,
      objectKey,
      fileName,
      mimeType: parsed.data.mimeType,
      fileSize: parsed.data.fileSize,
      width: null,
      height: null,
      status: "pending",
    });

    const uploadUrl = await getSignedUrl(
      storage.client,
      new PutObjectCommand({
        Bucket: storage.bucket,
        Key: objectKey,
        ContentType: parsed.data.mimeType,
      }),
      { expiresIn: 300 },
    );

    return Response.json({ id, uploadUrl }, { status: 201 });
  } catch (error) {
    await db.delete(mediaAssets).where(eq(mediaAssets.id, id));
    console.error("Gagal menyiapkan unggahan media ke R2.", error);
    return Response.json(
      { error: "Tidak dapat menyiapkan unggahan. Coba lagi." },
      { status: 502 },
    );
  }
}
