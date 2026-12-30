import { Fragment } from "react";
import type { ReactNode } from "react";
import type { ArticleDocument, ArticleNode } from "@/lib/data/types";
import { isSafeArticleUrl } from "@/lib/safe-article-url";

export type ArticleHeading = {
  id: string;
  level: 2 | 3;
  text: string;
};

function nodeText(node: ArticleNode): string {
  if (node.type === "text") return node.text ?? "";
  if (node.type === "hardBreak") return " ";
  return node.content?.map(nodeText).join("") ?? "";
}

function headingId(index: number, text: string) {
  const slug = text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  return `bagian-${index + 1}${slug ? `-${slug}` : ""}`;
}

export function getArticleHeadings(document: ArticleDocument): ArticleHeading[] {
  const headings: ArticleHeading[] = [];

  function visit(node: ArticleNode) {
    if (node.type === "heading") {
      const level = node.attrs?.level;
      if (level === 2 || level === 3) {
        const text = nodeText(node).trim();
        headings.push({
          id: headingId(headings.length, text),
          level,
          text,
        });
      }
    }

    node.content?.forEach(visit);
  }

  document.content.forEach(visit);
  return headings;
}

function renderText(node: ArticleNode, key: string): ReactNode {
  let content: ReactNode = node.text ?? "";

  for (const [index, mark] of (node.marks ?? []).entries()) {
    const markKey = `${key}-mark-${index}`;
    if (mark.type === "bold") {
      content = <strong key={markKey}>{content}</strong>;
    } else if (mark.type === "italic") {
      content = <em key={markKey}>{content}</em>;
    } else if (mark.type === "strike") {
      content = <s key={markKey}>{content}</s>;
    } else if (mark.type === "underline") {
      content = <u key={markKey}>{content}</u>;
    } else if (mark.type === "code") {
      content = <code key={markKey}>{content}</code>;
    } else if (mark.type === "link") {
      const href = mark.attrs?.href;
      if (href && isSafeArticleUrl(href)) {
        content = (
          <a href={href} key={markKey}>
            {content}
          </a>
        );
      }
    }
  }

  return content;
}

function renderNode(
  node: ArticleNode,
  key: string,
  headingIds: Iterator<string>,
): ReactNode {
  if (node.type === "text") return renderText(node, key);
  if (node.type === "hardBreak") return <br key={key} />;
  if (node.type === "horizontalRule") return <hr key={key} />;
  if (node.type === "image") {
    const src = typeof node.attrs?.src === "string" ? node.attrs.src : "";
    const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
    const width = typeof node.attrs?.width === "number" ? node.attrs.width : 1280;
    const height = typeof node.attrs?.height === "number" ? node.attrs.height : 720;
    if (!src) return null;
    return (
      <figure className="article-media" key={key}>
        {/* Native image keeps route-based R2 delivery and range behavior consistent. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={alt} height={height} loading="lazy" src={src} width={width} />
      </figure>
    );
  }
  if (node.type === "video") {
    const src = typeof node.attrs?.src === "string" ? node.attrs.src : "";
    const width = typeof node.attrs?.width === "number" ? node.attrs.width : 1280;
    const height = typeof node.attrs?.height === "number" ? node.attrs.height : 720;
    const label =
      typeof node.attrs?.alt === "string" ? node.attrs.alt : "Video artikel";
    if (!src) return null;
    return (
      <video
        aria-label={label}
        className="article-media"
        controls
        height={height}
        key={key}
        preload="none"
        width={width}
      >
        <source src={src} />
      </video>
    );
  }

  const children = node.content?.map((child, index) =>
    renderNode(child, `${key}-${index}`, headingIds),
  );

  switch (node.type) {
    case "doc":
      return <Fragment key={key}>{children}</Fragment>;
    case "paragraph":
      return <p key={key}>{children}</p>;
    case "heading": {
      const level = node.attrs?.level;
      const id = headingIds.next().value ?? "";
      if (level === 2) {
        return (
          <h2 id={id} key={key}>
            {children}
          </h2>
        );
      }
      if (level === 3) {
        return (
          <h3 id={id} key={key}>
            {children}
          </h3>
        );
      }
      return null;
    }
    case "bulletList":
      return <ul key={key}>{children}</ul>;
    case "orderedList": {
      const start = node.attrs?.start;
      return (
        <ol key={key} start={typeof start === "number" ? start : undefined}>
          {children}
        </ol>
      );
    }
    case "listItem":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return <blockquote key={key}>{children}</blockquote>;
    case "codeBlock":
      return (
        <pre key={key}>
          <code>{children}</code>
        </pre>
      );
    default:
      return null;
  }
}

export function renderArticleDocument(document: ArticleDocument) {
  const headingIds = getArticleHeadings(document).map((heading) => heading.id);
  const headingIdIterator = headingIds[Symbol.iterator]();
  return document.content.map((node, index) =>
    renderNode(node, `node-${index}`, headingIdIterator),
  );
}
