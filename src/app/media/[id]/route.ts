import {
  GetObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { and, eq, isNotNull, lte } from "drizzle-orm";
import { getOwnerSession } from "@/lib/admin-auth";
import { db } from "@/lib/db";
import { articleMedia, articles, mediaAssets } from "@/lib/db/schema";
import {
  getR2Storage,
  R2StorageConfigurationError,
} from "@/lib/storage/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

async function getVisibleAsset(id: string) {
  const [asset] = await db
    .select()
    .from(mediaAssets)
    .where(eq(mediaAssets.id, id))
    .limit(1);

  if (!asset || asset.status !== "ready") return null;

  const [publishedReference] = await db
    .select({ articleId: articleMedia.articleId })
    .from(articleMedia)
    .innerJoin(articles, eq(articleMedia.articleId, articles.id))
    .where(
      and(
        eq(articleMedia.mediaId, asset.id),
        eq(articles.status, "published"),
        isNotNull(articles.publishedAt),
        lte(articles.publishedAt, new Date()),
      ),
    )
    .limit(1);

  if (publishedReference) return asset;

  const owner = await getOwnerSession();
  return owner?.id === asset.ownerId ? asset : null;
}

function isValidRange(range: string, size: number) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return false;

  const start = match[1] ? Number(match[1]) : null;
  const end = match[2] ? Number(match[2]) : null;
  if (start === null) return Boolean(end && end > 0);
  if (start !== null && end !== null && start > end) return false;
  return start < size;
}

async function serveMedia(
  request: Request,
  { params }: RouteContext,
  headOnly = false,
) {
  const { id } = await params;
  const asset = await getVisibleAsset(id);
  if (!asset) {
    return new Response(null, {
      status: 404,
      headers: { "Cache-Control": "private, no-store" },
    });
  }

  const range = request.headers.get("range");
  if (range && !isValidRange(range, asset.fileSize)) {
    return new Response(null, {
      status: 416,
      headers: {
        "Accept-Ranges": "bytes",
        "Content-Range": `bytes */${asset.fileSize}`,
        "Cache-Control": "private, no-store",
      },
    });
  }

  try {
    const storage = getR2Storage();
    const commonHeaders = {
      "Accept-Ranges": "bytes",
      "Cache-Control": "private, no-store",
      "Content-Type": asset.mimeType,
      "X-Content-Type-Options": "nosniff",
      "Content-Disposition": "inline",
    };

    if (headOnly) {
      const metadata = await storage.client.send(
        new HeadObjectCommand({
          Bucket: storage.bucket,
          Key: asset.objectKey,
        }),
      );
      return new Response(null, {
        status: 200,
        headers: {
          ...commonHeaders,
          "Content-Length": String(metadata.ContentLength ?? asset.fileSize),
        },
      });
    }

    const object = await storage.client.send(
      new GetObjectCommand({
        Bucket: storage.bucket,
        Key: asset.objectKey,
        ...(range ? { Range: range } : {}),
      }),
    );

    if (!object.Body) {
      return new Response(null, {
        status: 502,
        headers: { "Cache-Control": "private, no-store" },
      });
    }

    return new Response(object.Body.transformToWebStream(), {
      status: range ? 206 : 200,
      headers: {
        ...commonHeaders,
        "Content-Length": String(object.ContentLength ?? asset.fileSize),
        ...(object.ContentRange ? { "Content-Range": object.ContentRange } : {}),
      },
    });
  } catch (error) {
    if (error instanceof R2StorageConfigurationError) {
      return new Response(null, {
        status: 503,
        headers: { "Cache-Control": "private, no-store" },
      });
    }

    console.error("Gagal membaca media dari R2.", error);
    return new Response(null, {
      status: 502,
      headers: { "Cache-Control": "private, no-store" },
    });
  }
}

export async function GET(request: Request, context: RouteContext) {
  return serveMedia(request, context);
}

export async function HEAD(request: Request, context: RouteContext) {
  return serveMedia(request, context, true);
}
