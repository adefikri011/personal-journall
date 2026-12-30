import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { isTrustedRequestOrigin } from "@/lib/api-origin";
import { getOwnerSession } from "@/lib/admin-auth";
import {
  getMediaFileRule,
  hasValidMediaSignature,
  isMediaMimeType,
  MAX_MEDIA_DIMENSION,
} from "@/lib/media-policy";
import { db } from "@/lib/db";
import { articleMedia, mediaAssets } from "@/lib/db/schema";
import {
  getR2Storage,
  R2StorageConfigurationError,
} from "@/lib/storage/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

const dimensionsSchema = z
  .object({
    width: z.number().int().min(1).max(MAX_MEDIA_DIMENSION),
    height: z.number().int().min(1).max(MAX_MEDIA_DIMENSION),
  })
  .strict();

export async function POST(request: Request, { params }: RouteContext) {
  if (!isTrustedRequestOrigin(request)) {
    return Response.json({ error: "Permintaan tidak diizinkan." }, { status: 403 });
  }

  const owner = await getOwnerSession();
  if (!owner) {
    return Response.json({ error: "Sesi admin diperlukan." }, { status: 401 });
  }

  const { id } = await params;
  const parsedDimensions = dimensionsSchema.safeParse(await request.json().catch(() => null));
  if (!parsedDimensions.success) {
    return Response.json({ error: "Dimensi media tidak valid." }, { status: 400 });
  }

  const [asset] = await db
    .select()
    .from(mediaAssets)
    .where(eq(mediaAssets.id, id))
    .limit(1);

  if (!asset || asset.ownerId !== owner.id) {
    return Response.json({ error: "Unggahan tidak ditemukan." }, { status: 404 });
  }
  if (asset.status === "ready") {
    return Response.json({ id: asset.id, ready: true });
  }

  if (!isMediaMimeType(asset.mimeType)) {
    return Response.json({ error: "Jenis media tidak didukung." }, { status: 400 });
  }
  const rule = getMediaFileRule(asset.fileName, asset.mimeType);
  if (!rule) {
    return Response.json({ error: "Jenis media tidak didukung." }, { status: 400 });
  }

  let storage: ReturnType<typeof getR2Storage>;
  try {
    storage = getR2Storage();
  } catch (error) {
    if (error instanceof R2StorageConfigurationError) {
      return Response.json(
        { error: "Penyimpanan media belum dikonfigurasi." },
        { status: 503 },
      );
    }

    console.error("Konfigurasi R2 tidak valid.", error);
    return Response.json({ error: "Penyimpanan media tidak tersedia." }, { status: 503 });
  }

  try {
    const storedObject = await storage.client.send(
      new HeadObjectCommand({
        Bucket: storage.bucket,
        Key: asset.objectKey,
      }),
    );

    if (
      storedObject.ContentLength !== asset.fileSize ||
      storedObject.ContentType !== asset.mimeType ||
      asset.fileSize > rule.maxBytes
    ) {
      await storage.client.send(
        new DeleteObjectCommand({
          Bucket: storage.bucket,
          Key: asset.objectKey,
        }),
      );
      await db.delete(mediaAssets).where(eq(mediaAssets.id, asset.id));
      return Response.json(
        { error: "Ukuran atau tipe file tidak sesuai." },
        { status: 422 },
      );
    }

    const signatureResponse = await storage.client.send(
      new GetObjectCommand({
        Bucket: storage.bucket,
        Key: asset.objectKey,
        Range: "bytes=0-31",
      }),
    );
    const signatureLength = signatureResponse.ContentLength;
    if (!signatureResponse.Body || !signatureLength || signatureLength > 32) {
      await signatureResponse.Body?.transformToWebStream().cancel();
      await storage.client.send(
        new DeleteObjectCommand({
          Bucket: storage.bucket,
          Key: asset.objectKey,
        }),
      );
      await db.delete(mediaAssets).where(eq(mediaAssets.id, asset.id));
      return Response.json({ error: "Isi file tidak valid." }, { status: 422 });
    }

    const signature = new Uint8Array(
      await new Response(
        signatureResponse.Body.transformToWebStream(),
      ).arrayBuffer(),
    );
    if (!hasValidMediaSignature(asset.mimeType, signature)) {
      await storage.client.send(
        new DeleteObjectCommand({
          Bucket: storage.bucket,
          Key: asset.objectKey,
        }),
      );
      await db.delete(mediaAssets).where(eq(mediaAssets.id, asset.id));
      return Response.json({ error: "Isi file tidak cocok dengan tipenya." }, { status: 422 });
    }

    const [readyAsset] = await db
      .update(mediaAssets)
      .set({
        width: parsedDimensions.data.width,
        height: parsedDimensions.data.height,
        status: "ready",
        updatedAt: new Date(),
      })
      .where(eq(mediaAssets.id, asset.id))
      .returning({ id: mediaAssets.id });

    if (!readyAsset) {
      return Response.json({ error: "Unggahan tidak ditemukan." }, { status: 404 });
    }

    return Response.json({ id: readyAsset.id, ready: true });
  } catch (error) {
    console.error("Gagal memverifikasi unggahan media di R2.", error);
    return Response.json(
      { error: "Unggahan belum dapat diverifikasi. Coba lagi." },
      { status: 502 },
    );
  }
}

export async function DELETE(request: Request, { params }: RouteContext) {
  if (!isTrustedRequestOrigin(request)) {
    return Response.json({ error: "Permintaan tidak diizinkan." }, { status: 403 });
  }

  const owner = await getOwnerSession();
  if (!owner) {
    return Response.json({ error: "Sesi admin diperlukan." }, { status: 401 });
  }

  const { id } = await params;
  const [asset] = await db
    .select()
    .from(mediaAssets)
    .where(eq(mediaAssets.id, id))
    .limit(1);

  if (!asset || asset.ownerId !== owner.id) {
    return Response.json({ error: "Unggahan tidak ditemukan." }, { status: 404 });
  }

  const [reference] = await db
    .select({ articleId: articleMedia.articleId })
    .from(articleMedia)
    .where(eq(articleMedia.mediaId, id))
    .limit(1);
  if (reference) {
    return Response.json(
      { error: "Media yang dipakai tulisan harus dihapus dari tulisan terlebih dahulu." },
      { status: 409 },
    );
  }

  try {
    const storage = getR2Storage();
    await storage.client.send(
      new DeleteObjectCommand({
        Bucket: storage.bucket,
        Key: asset.objectKey,
      }),
    );
    await db.delete(mediaAssets).where(eq(mediaAssets.id, asset.id));
    return new Response(null, { status: 204 });
  } catch (error) {
    if (error instanceof R2StorageConfigurationError) {
      return Response.json(
        { error: "Penyimpanan media belum dikonfigurasi." },
        { status: 503 },
      );
    }

    console.error("Gagal menghapus unggahan media dari R2.", error);
    return Response.json(
      { error: "Media belum dapat dihapus. Coba lagi." },
      { status: 502 },
    );
  }
}
