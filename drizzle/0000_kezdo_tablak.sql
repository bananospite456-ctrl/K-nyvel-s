CREATE TABLE "expenses" (
	"id" serial PRIMARY KEY NOT NULL,
	"date" date NOT NULL,
	"category" text NOT NULL,
	"description" text NOT NULL,
	"gross_amount" integer NOT NULL,
	"vat_rate" integer NOT NULL,
	"note" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoices" (
	"id" serial PRIMARY KEY NOT NULL,
	"number" text NOT NULL,
	"partner" text NOT NULL,
	"issue_date" date NOT NULL,
	"fulfillment_date" date NOT NULL,
	"due_date" date,
	"net_amount" integer NOT NULL,
	"vat_rate" integer NOT NULL,
	"paid" boolean DEFAULT false NOT NULL,
	"note" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
