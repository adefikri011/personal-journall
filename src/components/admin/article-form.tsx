"use client";

import Link from "next/link";
import { EditorContent, useEditor } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { Image } from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { useActionState, useEffect, useRef, useState } from "react";
import { createArticleAction, updateArticleAction } from "@/app/admin/(protected)/articles/actions";
import { isSafeArticleUrl } from "@/lib/safe-article-url";
import type { AdminArticle } from "@/lib/data/admin-articles";
import type { JournalCategory } from "@/lib/data/types";
import type {
  ArticleFormField,
  ArticleFormState,
} from "@/lib/article-form-state";
import { VideoNode } from "@/components/admin/video-node";
import { MAX_MEDIA_BATCH } from "@/lib/media-policy";

const emptyDocument = {
  type: "doc" as const,
  content: [{ type: "paragraph" }],
};

type ArticleFormProps = {
  categories: JournalCategory[];
  article?: AdminArticle;
};

function slugFromTitle(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120)
    .replace(/-+$/g, "");
}

function ErrorText({
  field,
  errors,
}: {
  field: ArticleFormField;
  errors: ArticleFormState["fieldErrors"];
}) {
  const message = errors?.[field];
  if (!message) return null;

  return (
    <span className="admin-field__error" id={`article-${field}-error`}>
      {message}
    </span>
  );
}

function ToolbarButton({
  active = false,
  children,
  disabled = false,
  label,
  onClick,
}: {
  active?: boolean;
  children: string;
  disabled?: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      aria-pressed={active}
      className="admin-editor-toolbar__button"
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

async function readMediaDimensions(file: File) {
  if (file.type.startsWith("image/")) {
    if ("createImageBitmap" in window) {
      try {
        const bitmap = await createImageBitmap(file);
        const dimensions = {
          width: bitmap.width,
          height: bitmap.height,
        };
        bitmap.close();
        return dimensions;
      } catch {
        // Fall through to the HTML image decoder.
      }
    }

    const url = URL.createObjectURL(file);
    try {
      const dimensions = await new Promise<{ width: number; height: number }>(
        (resolve, reject) => {
          const image = new window.Image();
          image.onload = () =>
            resolve({ width: image.naturalWidth, height: image.naturalHeight });
          image.onerror = () => reject(new Error("Gambar tidak dapat dibaca."));
          image.src = url;
        },
      );
      return dimensions;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const dimensions = await new Promise<{ width: number; height: number }>(
      (resolve, reject) => {
        const video = document.createElement("video");
        video.preload = "metadata";
        video.onloadedmetadata = () =>
          resolve({ width: video.videoWidth, height: video.videoHeight });
        video.onerror = () => reject(new Error("Video tidak dapat dibaca."));
        video.src = url;
      },
    );
    return dimensions;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function ArticleForm({ categories, article }: ArticleFormProps) {
  const initialState: ArticleFormState = {};
  const action = article
    ? updateArticleAction.bind(null, article.id)
    : createArticleAction;
  const [state, formAction, pending] = useActionState(action, initialState);
  const [title, setTitle] = useState(article?.title ?? "");
  const [slug, setSlug] = useState(article?.slug ?? "");
  const [excerpt, setExcerpt] = useState(article?.excerpt ?? "");
  const [categorySlug, setCategorySlug] = useState(
    article?.categorySlug ?? categories[0]?.slug ?? "",
  );
  const [tags, setTags] = useState(article?.tags.join(", ") ?? "");
  const [seoTitle, setSeoTitle] = useState(article?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(
    article?.seoDescription ?? "",
  );
  const [contentJson, setContentJson] = useState(
    JSON.stringify(article?.content ?? emptyDocument),
  );
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkHref, setLinkHref] = useState("");
  const [linkError, setLinkError] = useState("");
  const [mediaError, setMediaError] = useState("");
  const [mediaUploading, setMediaUploading] = useState(false);
  const mediaInputRef = useRef<HTMLInputElement>(null);
  const fieldErrors = state.fieldErrors;
  const slugEdited = useRef(Boolean(article?.slug));
  const initialContent = article?.content ?? emptyDocument;
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: {
          openOnClick: false,
          isAllowedUri: (url) => isSafeArticleUrl(url),
        },
      }),
      Placeholder.configure({
        placeholder: "Mulai menulis di sini.",
      }),
      Image.configure({
        allowBase64: false,
        inline: false,
      }),
      VideoNode,
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        "aria-labelledby": "article-content-label",
        "aria-describedby": "article-content-help",
        class: "admin-editor-content",
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      setContentJson(JSON.stringify(currentEditor.getJSON()));
    },
  });

  useEffect(() => {
    if (!editor) return;
    editor.setEditable(!pending);
    editor.view.dom.setAttribute("aria-invalid", String(Boolean(fieldErrors?.content)));
    editor.view.dom.setAttribute(
      "aria-describedby",
      fieldErrors?.content
        ? "article-content-help article-content-error"
        : "article-content-help",
    );
  }, [editor, fieldErrors?.content, pending]);

  async function uploadMedia(files: FileList | null) {
    if (!files || files.length === 0) return;
    if (files.length > MAX_MEDIA_BATCH) {
      setMediaError(`Unggah dibatasi ${MAX_MEDIA_BATCH} file setiap batch.`);
      return;
    }

    setMediaError("");
    setMediaUploading(true);

    try {
      for (const file of Array.from(files)) {
        const prepare = await fetch("/api/admin/media", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: file.name,
            mimeType: file.type,
            fileSize: file.size,
          }),
        });
        const prepared = await prepare.json().catch(() => null);
        if (!prepare.ok || !prepared?.uploadUrl || !prepared?.id) {
          throw new Error(prepared?.error ?? "File tidak dapat disiapkan.");
        }

        const dimensions = await readMediaDimensions(file);
        if (
          dimensions.width < 1 ||
          dimensions.height < 1 ||
          dimensions.width > 8192 ||
          dimensions.height > 8192
        ) {
          await fetch(`/api/admin/media/${prepared.id}`, {
            method: "DELETE",
          });
          throw new Error("Dimensi gambar atau video tidak didukung.");
        }

        const upload = await fetch(prepared.uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": file.type },
          body: file,
        });
        if (!upload.ok) {
          await fetch(`/api/admin/media/${prepared.id}`, { method: "DELETE" });
          throw new Error(`Unggah "${file.name}" gagal. Coba lagi.`);
        }

        const verify = await fetch(`/api/admin/media/${prepared.id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dimensions),
        });
        if (!verify.ok) {
          throw new Error(`Verifikasi "${file.name}" gagal. Coba lagi.`);
        }

        const src = `/media/${prepared.id}`;
        if (file.type.startsWith("video/")) {
          editor
            ?.chain()
            .focus()
            .insertContent({
              type: "video",
              attrs: {
                src,
                alt: file.name,
                width: dimensions.width,
                height: dimensions.height,
              },
            })
            .run();
        } else {
          editor
            ?.chain()
            .focus()
            .setImage({
              src,
              alt: "",
              title: file.name,
              width: dimensions.width,
              height: dimensions.height,
            })
            .run();
        }
      }
    } catch (error) {
      setMediaError(
        error instanceof Error ? error.message : "Media gagal diunggah.",
      );
    } finally {
      setMediaUploading(false);
      if (mediaInputRef.current) mediaInputRef.current.value = "";
    }
  }

  function applyLink() {
    const href = linkHref.trim();
    if (!isSafeArticleUrl(href)) {
      setLinkError("Gunakan tautan HTTP, HTTPS, mailto, atau jalur internal.");
      return;
    }

    editor?.chain().focus().setLink({ href }).run();
    setLinkHref("");
    setLinkError("");
    setLinkOpen(false);
  }

  const titleErrorId = fieldErrors?.title ? "article-title-error" : undefined;
  const slugErrorId = fieldErrors?.slug ? "article-slug-error" : undefined;
  const excerptErrorId = fieldErrors?.excerpt
    ? "article-excerpt-error"
    : undefined;
  const categoryErrorId = fieldErrors?.categorySlug
    ? "article-categorySlug-error"
    : undefined;
  const tagsErrorId = fieldErrors?.tags ? "article-tags-error" : undefined;
  const seoTitleErrorId = fieldErrors?.seoTitle
    ? "article-seoTitle-error"
    : undefined;
  const seoDescriptionErrorId = fieldErrors?.seoDescription
    ? "article-seoDescription-error"
    : undefined;

  return (
    <form
      action={formAction}
      aria-busy={pending}
      className="admin-article-form"
    >
      <input name="content" type="hidden" value={contentJson} />
      {state.message ? (
        <p className="admin-form-message" role="alert">
          {state.message}
        </p>
      ) : null}

      <fieldset className="admin-article-editor-grid" disabled={pending}>
        <div className="admin-article-writing">
          <div className="admin-field">
            <label htmlFor="article-title">Judul tulisan</label>
            <input
              aria-describedby={titleErrorId}
              aria-invalid={Boolean(titleErrorId)}
              autoComplete="off"
              id="article-title"
              maxLength={180}
              name="title"
              onChange={(event) => {
                const nextTitle = event.target.value;
                setTitle(nextTitle);
                if (!slugEdited.current) setSlug(slugFromTitle(nextTitle));
              }}
              required
              value={title}
            />
            <ErrorText errors={fieldErrors} field="title" />
          </div>

          <div className="admin-field">
            <label htmlFor="article-excerpt">Ringkasan</label>
            <textarea
              aria-describedby={excerptErrorId}
              aria-invalid={Boolean(excerptErrorId)}
              id="article-excerpt"
              maxLength={320}
              name="excerpt"
              onChange={(event) => setExcerpt(event.target.value)}
              rows={3}
              value={excerpt}
            />
            <span className="admin-field__hint">
              Dipakai pada daftar tulisan dan metadata. Jika kosong, ringkasan
              diambil dari isi artikel.
            </span>
            <ErrorText errors={fieldErrors} field="excerpt" />
          </div>

          <div className="admin-field">
            <span className="admin-field__label" id="article-content-label">
              Isi tulisan
            </span>
            <p className="admin-field__hint" id="article-content-help">
              Teks, tautan, foto, dan video aman didukung. Pilih sampai 20
              file dalam satu unggahan.
            </p>
            <div className="admin-editor">
              <div aria-label="Format tulisan" className="admin-editor-toolbar" role="toolbar">
                <ToolbarButton
                  active={Boolean(editor?.isActive("paragraph"))}
                  disabled={!editor || pending}
                  label="Paragraf"
                  onClick={() => editor?.chain().focus().setParagraph().run()}
                >
                  P
                </ToolbarButton>
                <ToolbarButton
                  active={Boolean(editor?.isActive("heading", { level: 2 }))}
                  disabled={!editor || pending}
                  label="Judul bagian tingkat 2"
                  onClick={() =>
                    editor?.chain().focus().toggleHeading({ level: 2 }).run()
                  }
                >
                  H2
                </ToolbarButton>
                <ToolbarButton
                  active={Boolean(editor?.isActive("heading", { level: 3 }))}
                  disabled={!editor || pending}
                  label="Judul bagian tingkat 3"
                  onClick={() =>
                    editor?.chain().focus().toggleHeading({ level: 3 }).run()
                  }
                >
                  H3
                </ToolbarButton>
                <ToolbarButton
                  active={Boolean(editor?.isActive("bold"))}
                  disabled={!editor || pending}
                  label="Tebal"
                  onClick={() => editor?.chain().focus().toggleBold().run()}
                >
                  B
                </ToolbarButton>
                <ToolbarButton
                  active={Boolean(editor?.isActive("italic"))}
                  disabled={!editor || pending}
                  label="Miring"
                  onClick={() => editor?.chain().focus().toggleItalic().run()}
                >
                  I
                </ToolbarButton>
                <ToolbarButton
                  active={Boolean(editor?.isActive("bulletList"))}
                  disabled={!editor || pending}
                  label="Daftar berpoin"
                  onClick={() =>
                    editor?.chain().focus().toggleBulletList().run()
                  }
                >
                  Daftar
                </ToolbarButton>
                <ToolbarButton
                  active={Boolean(editor?.isActive("orderedList"))}
                  disabled={!editor || pending}
                  label="Daftar bernomor"
                  onClick={() =>
                    editor?.chain().focus().toggleOrderedList().run()
                  }
                >
                  Nomor
                </ToolbarButton>
                <ToolbarButton
                  active={Boolean(editor?.isActive("blockquote"))}
                  disabled={!editor || pending}
                  label="Kutipan"
                  onClick={() =>
                    editor?.chain().focus().toggleBlockquote().run()
                  }
                >
                  Kutipan
                </ToolbarButton>
                <ToolbarButton
                  active={Boolean(editor?.isActive("codeBlock"))}
                  disabled={!editor || pending}
                  label="Blok kode"
                  onClick={() =>
                    editor?.chain().focus().toggleCodeBlock().run()
                  }
                >
                  Kode
                </ToolbarButton>
                <ToolbarButton
                  active={Boolean(editor?.isActive("link"))}
                  disabled={!editor || pending}
                  label="Tambah tautan"
                  onClick={() => setLinkOpen((open) => !open)}
                >
                  Tautan
                </ToolbarButton>
                <ToolbarButton
                  disabled={!editor || pending || mediaUploading}
                  label="Unggah foto atau video"
                  onClick={() => mediaInputRef.current?.click()}
                >
                  Media
                </ToolbarButton>
              </div>
              <input
                accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm"
                className="admin-media-input"
                disabled={pending || mediaUploading}
                multiple
                onChange={(event) => uploadMedia(event.currentTarget.files)}
                ref={mediaInputRef}
                type="file"
              />
              {mediaUploading ? (
                <p className="admin-media-status" role="status">
                  Mengunggah dan memeriksa media...
                </p>
              ) : null}
              {mediaError ? (
                <p className="admin-field__error" role="alert">
                  {mediaError}
                </p>
              ) : null}
              {linkOpen ? (
                <div
                  aria-label="Tambahkan tautan"
                  className="admin-editor-link"
                  role="group"
                >
                  <label htmlFor="article-link-url">Alamat tautan</label>
                  <input
                    autoComplete="url"
                    id="article-link-url"
                    onChange={(event) => setLinkHref(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        applyLink();
                      }
                    }}
                    type="text"
                    value={linkHref}
                  />
                  {linkError ? (
                    <span className="admin-field__error" role="alert">
                      {linkError}
                    </span>
                  ) : null}
                  <button
                    className="admin-editor-toolbar__button"
                    onClick={applyLink}
                    type="button"
                  >
                    Terapkan tautan
                  </button>
                  <button
                    className="admin-editor-toolbar__button"
                    onClick={() => {
                      setLinkOpen(false);
                      setLinkError("");
                    }}
                    type="button"
                  >
                    Batal
                  </button>
                </div>
              ) : null}
              {editor ? (
                <EditorContent editor={editor} />
              ) : (
                <p className="admin-editor-loading" role="status">
                  Menyiapkan editor...
                </p>
              )}
            </div>
            <ErrorText errors={fieldErrors} field="content" />
          </div>
        </div>

        <aside aria-label="Metadata tulisan" className="admin-article-metadata">
          <div className="admin-field">
            <label htmlFor="article-slug">Slug URL</label>
            <input
              aria-describedby={slugErrorId}
              aria-invalid={Boolean(slugErrorId)}
              autoCapitalize="none"
              autoComplete="off"
              id="article-slug"
              maxLength={120}
              name="slug"
              onChange={(event) => {
                slugEdited.current = true;
                setSlug(event.target.value);
              }}
              pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
              required
              value={slug}
            />
            <span className="admin-field__hint">
              URL publik: /journal/{slug || "slug-tulisan"}
            </span>
            <ErrorText errors={fieldErrors} field="slug" />
          </div>

          <div className="admin-field">
            <label htmlFor="article-category">Kategori</label>
            <select
              aria-describedby={categoryErrorId}
              aria-invalid={Boolean(categoryErrorId)}
              id="article-category"
              name="categorySlug"
              onChange={(event) => setCategorySlug(event.target.value)}
              required
              value={categorySlug}
            >
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
            <ErrorText errors={fieldErrors} field="categorySlug" />
          </div>

          <div className="admin-field">
            <label htmlFor="article-tags">Tag</label>
            <input
              aria-describedby={tagsErrorId}
              aria-invalid={Boolean(tagsErrorId)}
              id="article-tags"
              maxLength={600}
              name="tags"
              onChange={(event) => setTags(event.target.value)}
              value={tags}
            />
            <span className="admin-field__hint">
              Pisahkan dengan koma, maksimal 12 tag.
            </span>
            <ErrorText errors={fieldErrors} field="tags" />
          </div>

          <details className="admin-article-seo">
            <summary>Metadata pencarian (opsional)</summary>
            <div className="admin-field">
              <label htmlFor="article-seo-title">Judul SEO</label>
              <input
                aria-describedby={seoTitleErrorId}
                aria-invalid={Boolean(seoTitleErrorId)}
                id="article-seo-title"
                maxLength={180}
                name="seoTitle"
                onChange={(event) => setSeoTitle(event.target.value)}
                value={seoTitle}
              />
              <ErrorText errors={fieldErrors} field="seoTitle" />
            </div>
            <div className="admin-field">
              <label htmlFor="article-seo-description">
                Deskripsi SEO
              </label>
              <textarea
                aria-describedby={seoDescriptionErrorId}
                aria-invalid={Boolean(seoDescriptionErrorId)}
                id="article-seo-description"
                maxLength={320}
                name="seoDescription"
                onChange={(event) => setSeoDescription(event.target.value)}
                rows={3}
                value={seoDescription}
              />
              <ErrorText errors={fieldErrors} field="seoDescription" />
            </div>
          </details>

          <p className="admin-article-status">
            Status: <strong>{article?.status === "published" ? "Terbit" : "Draf"}</strong>
          </p>
          {article?.status === "published" ? (
            <p className="admin-field__hint">
              Menyimpan sebagai draf akan menyembunyikan tulisan dari situs
              publik.
            </p>
          ) : null}
        </aside>
      </fieldset>

      <footer className="admin-article-actions">
        <Link className="admin-link" href="/admin/articles">
          Kembali
        </Link>
        <button
          className="admin-submit admin-submit--secondary"
          disabled={pending}
          name="intent"
          type="submit"
          value="draft"
        >
          {pending ? "Menyimpan..." : "Simpan draf"}
        </button>
        <button
          className="admin-submit"
          disabled={pending}
          name="intent"
          type="submit"
          value="published"
        >
          {pending
            ? "Menyimpan..."
            : article?.status === "published"
              ? "Simpan perubahan"
              : "Terbitkan"}
        </button>
      </footer>
    </form>
  );
}
