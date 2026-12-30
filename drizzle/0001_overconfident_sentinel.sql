CREATE TYPE "public"."article_status" AS ENUM('draft', 'published');--> statement-breakpoint
CREATE TABLE "articles" (
	"id" text PRIMARY KEY NOT NULL,
	"author_id" text NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"excerpt" text NOT NULL,
	"content" jsonb NOT NULL,
	"category_slug" text NOT NULL,
	"tags" text[] DEFAULT '{}' NOT NULL,
	"status" "article_status" DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone,
	"seo_title" text,
	"seo_description" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "articles_slug_format_check" CHECK ("articles"."slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
	CONSTRAINT "articles_title_nonempty_check" CHECK (length(trim("articles"."title")) > 0),
	CONSTRAINT "articles_publication_status_check" CHECK (("articles"."status" = 'published' AND "articles"."published_at" IS NOT NULL) OR ("articles"."status" = 'draft' AND "articles"."published_at" IS NULL))
);
--> statement-breakpoint
CREATE TABLE "journal_categories" (
	"slug" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
INSERT INTO "journal_categories" ("slug", "name") VALUES
	('academic', 'Academic'),
	('campus-organization', 'Campus & Organization'),
	('technology-learning', 'Technology & Learning'),
	('projects-experiments', 'Projects & Experiments'),
	('personal-notes', 'Personal Notes'),
	('events-documentation', 'Events & Documentation');
--> statement-breakpoint
ALTER TABLE "articles" ADD CONSTRAINT "articles_author_id_user_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."user"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "articles" ADD CONSTRAINT "articles_category_slug_journal_categories_slug_fk" FOREIGN KEY ("category_slug") REFERENCES "public"."journal_categories"("slug") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "articles_slug_unique" ON "articles" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "articles_author_updated_idx" ON "articles" USING btree ("author_id","updated_at");--> statement-breakpoint
CREATE INDEX "articles_publication_idx" ON "articles" USING btree ("status","published_at");