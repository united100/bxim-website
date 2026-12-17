import { createServerFn } from "@tanstack/react-start";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  ScanCommand,
  GetCommand,
  PutCommand,
  UpdateCommand,
  DeleteCommand,
} from "@aws-sdk/lib-dynamodb";
import type { Post, PostInput, ContactSubmission } from "./types";
import { requireAdmin } from "./admin-auth";
import { z } from "zod";

const fallbackPosts: Post[] = [
  {
    id: "iso-27001-audit-guide",
    title: "How to Prepare for an ISO 27001 Audit",
    slug: "how-to-prepare-for-iso-27001-audit",
    excerpt: "A practical readiness checklist covering scope, risk treatment, evidence, internal audits, and management review.",
    category: "ISO 27001",
    published: true,
    published_at: "2026-08-18T09:00:00.000Z",
    created_at: "2026-08-18T09:00:00.000Z",
    updated_at: "2026-08-18T09:00:00.000Z",
    content: `## Start with a clear ISMS scope

Define the people, processes, locations, and technology covered by your Information Security Management System. A precise scope prevents confusion and makes every later control easier to evaluate.

## Complete the core readiness work

- Build and maintain an asset inventory
- Perform a documented information security risk assessment
- Create a risk treatment plan and Statement of Applicability
- Assign owners for policies, controls, and evidence
- Run an internal audit before the certification assessment
- Record a formal management review

## Make evidence easy to verify

Auditors need evidence that controls operate consistently, not only that policies exist. Keep access reviews, training records, backup tests, incident exercises, and supplier assessments organized by control.

## Treat findings as improvements

Close gaps with owners and deadlines. A focused remediation plan demonstrates that security governance is active and measurable.`,
  },
  {
    id: "aws-security-misconfigurations",
    title: "Common AWS Security Misconfigurations to Fix First",
    slug: "common-aws-security-misconfigurations",
    excerpt: "Prioritize identity, public access, logging, encryption, and network controls to reduce cloud risk quickly.",
    category: "AWS Security",
    published: true,
    published_at: "2026-08-06T09:00:00.000Z",
    created_at: "2026-08-06T09:00:00.000Z",
    updated_at: "2026-08-06T09:00:00.000Z",
    content: `## Identity comes first

Overly broad IAM permissions remain one of the most consequential cloud risks. Replace wildcard permissions, require MFA, remove dormant credentials, and use short-lived roles wherever possible.

## Review exposure and visibility

Check S3 public access, security groups, internet-facing services, CloudTrail coverage, GuardDuty, and centralized log retention. Teams cannot respond to activity they cannot see.

## Protect critical data

Verify encryption for storage and databases, restrict key administration, and test backup restoration. Prioritize fixes by business impact rather than treating every finding equally.`,
  },
  {
    id: "security-review-vs-vulnerability-assessment",
    title: "Vulnerability Assessment vs. Security Review",
    slug: "vulnerability-assessment-vs-security-review",
    excerpt: "Understand the difference between automated vulnerability discovery and a broader review of architecture, controls, and business risk.",
    category: "Security Best Practices",
    published: true,
    published_at: "2026-07-24T09:00:00.000Z",
    created_at: "2026-07-24T09:00:00.000Z",
    updated_at: "2026-07-24T09:00:00.000Z",
    content: `## Vulnerability assessments find known weaknesses

A vulnerability assessment uses tools and expert validation to identify exposed software, missing patches, weak configurations, and known security issues.

## Security reviews provide wider context

A security review also examines architecture, identity, processes, monitoring, data flows, and business-critical scenarios. It explains how weaknesses combine and which improvements deserve priority.

## Choose based on the decision you need to make

Use a vulnerability assessment for recurring technical hygiene. Choose a broader security review when launching a product, changing architecture, preparing for compliance, or building a security roadmap.`,
  },
];

function getClient() {
  return DynamoDBDocumentClient.from(
    new DynamoDBClient({ region: process.env.AWS_REGION || "us-east-1" }),
  );
}

function table() {
  return process.env.DYNAMODB_TABLE || "blog_posts";
}

export const getAllPosts = createServerFn()
  .middleware([requireAdmin])
  .handler(async (): Promise<Post[]> => {
  const { Items = [] } = await getClient().send(
    new ScanCommand({ TableName: table() }),
  );
  return (Items as Post[]).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
});

export const getPublishedPosts = createServerFn().handler(async (): Promise<Post[]> => {
  try {
    const { Items = [] } = await getClient().send(
      new ScanCommand({
        TableName: table(),
        FilterExpression: "published = :p",
        ExpressionAttributeValues: { ":p": true },
      }),
    );
    const posts = (Items as Post[]).sort(
      (a, b) =>
        new Date(b.published_at ?? b.created_at).getTime() -
        new Date(a.published_at ?? a.created_at).getTime(),
    );
    return posts.length > 0 ? posts : fallbackPosts;
  } catch {
    return fallbackPosts;
  }
});

export const getPostBySlug = createServerFn({ method: "GET" })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }): Promise<Post | null> => {
    if (!slug) return null;
    try {
      const { Items = [] } = await getClient().send(
        new ScanCommand({
          TableName: table(),
          FilterExpression: "slug = :s AND published = :p",
          ExpressionAttributeValues: { ":s": slug, ":p": true },
          Limit: 1,
        }),
      );
      return (Items[0] as Post) ?? fallbackPosts.find((post) => post.slug === slug) ?? null;
    } catch {
      return fallbackPosts.find((post) => post.slug === slug) ?? null;
    }
  });

export const getPostById = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .inputValidator((id: string) => z.string().min(1).max(100).parse(id))
  .handler(async ({ data: id }): Promise<Post | null> => {
    const { Item } = await getClient().send(
      new GetCommand({ TableName: table(), Key: { id } }),
    );
    return (Item as Post) ?? null;
  });

export const createPost = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((input: PostInput) => postInputSchema.parse(input))
  .handler(async ({ data: input }): Promise<Post> => {
    const now = new Date().toISOString();
    const post: Post = {
      ...input,
      id: crypto.randomUUID(),
      created_at: now,
      updated_at: now,
    };
    await getClient().send(new PutCommand({ TableName: table(), Item: post }));
    return post;
  });

export const updatePost = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: { id: string } & PostInput) => postInputSchema.extend({ id: z.string().min(1).max(100) }).parse(data))
  .handler(async ({ data: { id, ...input } }): Promise<void> => {
    await getClient().send(
      new UpdateCommand({
        TableName: table(),
        Key: { id },
        UpdateExpression:
          "SET title = :t, slug = :s, excerpt = :e, #ct = :c, category = :cat, published = :p, published_at = :pa, updated_at = :ua",
        ExpressionAttributeNames: { "#ct": "content" },
        ExpressionAttributeValues: {
          ":t": input.title,
          ":s": input.slug,
          ":e": input.excerpt,
          ":c": input.content,
          ":cat": input.category,
          ":p": input.published,
          ":pa": input.published_at,
          ":ua": new Date().toISOString(),
        },
      }),
    );
  });

export const togglePublish = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator(
    (data: { id: string; published: boolean; published_at: string | null }) => z.object({
      id: z.string().min(1).max(100),
      published: z.boolean(),
      published_at: z.string().datetime().nullable(),
    }).parse(data),
  )
  .handler(async ({ data: { id, published, published_at } }): Promise<void> => {
    await getClient().send(
      new UpdateCommand({
        TableName: table(),
        Key: { id },
        UpdateExpression: "SET published = :p, published_at = :pa, updated_at = :ua",
        ExpressionAttributeValues: {
          ":p": published,
          ":pa": published_at,
          ":ua": new Date().toISOString(),
        },
      }),
    );
  });

export const deletePost = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((id: string) => z.string().min(1).max(100).parse(id))
  .handler(async ({ data: id }): Promise<void> => {
    await getClient().send(
      new DeleteCommand({ TableName: table(), Key: { id } }),
    );
  });

// ── Contact submissions ────────────────────────────────────────────────────────
const CONTACTS_TABLE = () => process.env.CONTACTS_TABLE || "contact_submissions";

export const getContacts = createServerFn()
  .middleware([requireAdmin])
  .handler(async (): Promise<ContactSubmission[]> => {
  const { Items = [] } = await getClient().send(
    new ScanCommand({ TableName: CONTACTS_TABLE() }),
  );
  return (Items as ContactSubmission[]).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data: z.input<typeof contactSchema>) => contactSchema.parse(data))
  .handler(async ({ data }): Promise<void> => {
    const { company_url: _honeypot, ...fields } = data;
    const item: ContactSubmission = {
      ...fields,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };
    await getClient().send(new PutCommand({ TableName: CONTACTS_TABLE(), Item: item }));
  });

const postInputSchema = z.object({
  title: z.string().trim().min(1).max(180),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(180),
  excerpt: z.string().trim().max(500),
  content: z.string().trim().min(1).max(100000),
  category: z.string().trim().min(1).max(80),
  published: z.boolean(),
  published_at: z.string().datetime().nullable(),
});

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  company: z.string().trim().max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(30),
  service: z.string().trim().max(100),
  message: z.string().trim().min(1).max(3000),
  preferred_date: z.string().trim().max(30),
  need: z.enum(["support", "security", "other"]),
  website: z.string().trim().max(200).optional(),
  ticket_volume: z.string().trim().max(40).optional(),
  channels: z.array(z.enum(["email", "chat", "tickets", "social"])).max(4).optional(),
  helpdesk: z.string().trim().max(80).optional(),
  source: z.string().trim().max(300).optional(),
  // Honeypot: real visitors never fill this hidden field.
  company_url: z.string().max(0).optional(),
});
