CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar,
	"email" varchar,
	"imageUrl" varchar,
	"subscription" boolean DEFAULT false
);
--> statement-breakpoint
CREATE TABLE "videoData" (
	"id" serial PRIMARY KEY NOT NULL,
	"script" json,
	"audioFileUrl" varchar NOT NULL,
	"captions" json NOT NULL,
	"imageList" varchar[],
	"createdBy" varchar NOT NULL
);
