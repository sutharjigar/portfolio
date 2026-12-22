// ─── Static Portfolio Data ─────────────────────────────────────────────────
// Single source of truth for all content. Mirrors the current resume —
// components never contain raw data arrays.

import {
  Terminal, Server, Globe, Database, Cloud, Sparkles, Cpu, GitBranch, Mail, Phone, MapPin,
} from "lucide-react";
import type {
  ContactInfoItem, ExperienceItem, Project, SkillCategory, Stat, StackSection,
} from "./types";
import { CONTACT_EMAIL, CONTACT_LOCATION, CONTACT_PHONE, NPM_PACKAGE_URL } from "./constants";

// ── Identity ──────────────────────────────────────────────────────────────

export const NAME = "Jigar Suthar";
export const ROLE = "Full Stack AI Engineer";
export const TAGLINE =
  "I build full stack products with AI at their core — fast TypeScript backends, React frontends and agentic workflows that hold up in production.";

// ── Summary ───────────────────────────────────────────────────────────────

export const SUMMARY = [
  "Full stack AI engineer with 3+ years of experience shipping scalable production systems across Node.js, TypeScript, NestJS, React, PostgreSQL and Redis. Strong foundation in algorithms and system design.",
  "I build and work with AI agents day to day: agentic coding tools and parallel sub-agents speed up design, coding, review and testing, and I bring the same agent-driven approach to the products I build, while keeping full ownership of quality.",
];

export const HERO_TAGS = ["TypeScript", "React", "Node.js", "NestJS", "AI Agents", "PostgreSQL"];

export const STATS: Stat[] = [
  { value: "90K+", label: "Live users served" },
  { value: "800→10 ms", label: "API latency, Telemart" },
  { value: "19 GB", label: "Migrated, zero data loss" },
  { value: "5,000+", label: "Concurrent users" },
];

// ── Experience ────────────────────────────────────────────────────────────

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "PedalsUp",
    period: "May 2026 – Present",
    location: "Ahmedabad, India",
    current: true,
    bullets: [
      "Built backend services for an Instagram-like social media app (feed, posts, stories, likes, comments, follows, notifications) using Node.js, NestJS, TypeScript, PostgreSQL and Redis, serving 90K+ live users.",
      "Led the production migration of 19 GB of data across 48 collections from MongoDB to PostgreSQL, completed in under 4 hours with zero data loss: designed the relational schema and wrote backfill and validation scripts.",
      "Designing REST APIs for the Telemart e-commerce platform (customer, vendor and admin apps) in NestJS, TypeScript, PostgreSQL and Redis; cut API latency from 800 ms to 10 ms (98.75%) through Redis caching, query restructuring, indexing and removal of redundant database calls.",
      "Improved Caryaar car-rental API response time from 100 ms to 10–20 ms (80–90%) by optimizing Express.js, PostgreSQL queries and Redis caching.",
      "Integrated Surepass Aadhaar APIs for identity verification, reducing manual KYC processing time by 60%.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Seaflux Technologies",
    note: "Promoted Intern → Junior → Software Engineer in 12 months",
    period: "Jan 2024 – Apr 2026",
    location: "Ahmedabad, India",
    bullets: [
      "Built the backend of a real-time multi-exchange crypto trading platform with Node.js, TypeScript, PostgreSQL, Redis and WebSockets, supporting 5,000+ concurrent users at 99.9% uptime.",
      "Developed Grid Trading and DCA bot engines across 5 exchanges (Binance, OKX, Bybit, Bithumb, Upbit), adding retry logic and rate limiting that eliminated 95% of failed API calls.",
      "Streamed live market data, order books and PnL to 1,000+ users over WebSockets with sub-100 ms latency.",
      "Optimized PostgreSQL schemas across 60+ entities with targeted indexing, reducing query time by 40%; lowered error rates by 25% using Redis caching and AWS CloudWatch monitoring.",
      "Automated subscription billing with PayPal webhooks, improving billing accuracy by 40%, and secured exchange API keys by moving them to AWS Secrets Manager.",
    ],
  },
];

// ── Projects ──────────────────────────────────────────────────────────────

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: "social-app-backend-migration",
    title: "Social Media Backend & MongoDB → PostgreSQL Migration",
    kind: "PedalsUp · Production",
    company: "PedalsUp",
    period: "May 2026 – Present",
    summary:
      "Backend for an Instagram-like app serving 90K+ live users, plus a live migration of 19 GB from MongoDB to PostgreSQL.",
    points: [
      "Built backend services for feed, posts, stories, likes, comments, follows and notifications using Node.js, NestJS, TypeScript, PostgreSQL and Redis.",
      "Led the production migration of 19 GB of data across 48 collections from MongoDB to PostgreSQL, completed in under 4 hours with zero data loss.",
      "Designed the relational schema and wrote the backfill and validation scripts that made the cut-over verifiable.",
    ],
    results: [
      { value: "90K+", label: "Live users" },
      { value: "19 GB", label: "Data migrated" },
      { value: "<4 hrs", label: "Cut-over time" },
      { value: "0", label: "Data lost" },
    ],
    tags: ["Node.js", "NestJS", "TypeScript", "PostgreSQL", "Redis", "MongoDB"],
  },
  {
    id: 2,
    slug: "crypto-trading-platform",
    title: "Multi-Exchange Crypto Trading Platform",
    kind: "Seaflux Technologies",
    company: "Seaflux Technologies",
    period: "Jan 2024 – Apr 2026",
    summary:
      "Real-time trading backend with Grid and DCA bot engines across five exchanges.",
    points: [
      "Built the backend with Node.js, TypeScript, PostgreSQL, Redis and WebSockets, supporting 5,000+ concurrent users at 99.9% uptime.",
      "Developed Grid Trading and DCA bot engines across 5 exchanges (Binance, OKX, Bybit, Bithumb, Upbit); retry logic and rate limiting eliminated 95% of failed API calls.",
      "Streamed live market data, order books and PnL to 1,000+ users over WebSockets with sub-100 ms latency.",
      "Optimized PostgreSQL schemas across 60+ entities, cutting query time by 40%; lowered error rates by 25% with Redis caching and AWS CloudWatch monitoring.",
      "Automated subscription billing with PayPal webhooks (+40% billing accuracy) and moved exchange API keys to AWS Secrets Manager.",
    ],
    results: [
      { value: "5,000+", label: "Concurrent users" },
      { value: "99.9%", label: "Uptime" },
      { value: "95%", label: "Fewer failed API calls" },
      { value: "<100 ms", label: "Live data latency" },
    ],
    // Live market-data path. Derived from the resume + earlier portfolio copy (RabbitMQ price-ingestion workers) — confirm with Jigar.
    architecture: ["Exchange APIs (5)", "Price ingestion workers", "Redis cache", "WebSocket server", "User dashboards"],
    tags: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "WebSockets", "AWS"],
  },
  {
    id: 3,
    slug: "telemart-api",
    title: "Telemart E-commerce API",
    kind: "PedalsUp · Production",
    company: "PedalsUp",
    period: "May 2026 – Present",
    summary:
      "REST APIs powering customer, vendor and admin apps for an e-commerce platform.",
    points: [
      "Designing REST APIs for the customer, vendor and admin apps in NestJS, TypeScript, PostgreSQL and Redis.",
      "Cut API latency from 800 ms to 10 ms (98.75%) through Redis caching, query restructuring, indexing and removal of redundant database calls.",
    ],
    results: [
      { value: "800→10 ms", label: "API latency" },
      { value: "98.75%", label: "Faster" },
    ],
    tags: ["NestJS", "TypeScript", "PostgreSQL", "Redis"],
  },
  {
    id: 4,
    slug: "multi-db-event-logger",
    title: "multi-db-event-logger",
    kind: "Open-source npm package",
    company: "Personal project",
    summary:
      "One event-logging API across PostgreSQL and MongoDB, so services stop duplicating logging code per database.",
    points: [
      "Built and published an npm package that gives services a single event-logging API across 2 databases (PostgreSQL and MongoDB).",
      "Removes duplicate logging code per database, and is adopted in production at PedalsUp for application event logging.",
    ],
    results: [
      { value: "2", label: "Databases, one API" },
      { value: "Prod", label: "Used at PedalsUp" },
    ],
    tags: ["Node.js", "PostgreSQL", "MongoDB", "npm"],
    link: { href: NPM_PACKAGE_URL, label: "View on npm" },
  },
];

// ── Skills ────────────────────────────────────────────────────────────────

export const SKILL_CATEGORIES: SkillCategory[] = [
  { icon: Terminal, label: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "C++", "SQL"] },
  { icon: Server, label: "Backend", items: ["Node.js", "NestJS", "Express.js", "REST APIs", "WebSockets", "Microservices", "Event-Driven Architecture", "RabbitMQ"] },
  { icon: Database, label: "Databases", items: ["PostgreSQL", "MongoDB", "Redis", "TypeORM", "Mongoose", "Database Migration", "Query Optimization"] },
  { icon: Globe, label: "Frontend", items: ["React.js", "Redux Toolkit", "HTML5", "CSS3"] },
  { icon: Sparkles, label: "AI Engineering", items: ["LLM APIs", "AI Agents", "Sub-Agents", "Tool Use / MCP", "Prompt Engineering", "Claude Code", "Google Antigravity", "AI-Assisted Development"] },
  { icon: Cloud, label: "Cloud & DevOps", items: ["AWS (CloudWatch, Secrets Manager)", "Docker", "Linux", "PM2", "Git", "CI/CD"] },
  { icon: Cpu, label: "Core CS", items: ["Data Structures & Algorithms", "System Design", "Distributed Systems", "OOP", "Caching", "Scalability"] },
];

// ── Education & Achievements ──────────────────────────────────────────────

export const EDUCATION = {
  institution: "L J Institute of Engineering and Technology",
  degree: "Bachelor of Engineering in Computer Engineering",
  period: "Aug 2020 – May 2024",
  gpa: "7.76 / 10",
};

export const ACHIEVEMENTS = [
  { title: "Problem Solving", detail: "Solved 350+ DSA problems on LeetCode." },
];

// ── Stack / Uses ──────────────────────────────────────────────────────────

export const STACK_SECTIONS: StackSection[] = [
  {
    icon: Terminal,
    title: "Languages",
    items: [
      { name: "TypeScript", description: "Default for everything — types catch bugs early and keep large codebases maintainable." },
      { name: "JavaScript", description: "Modern ES6+ fluency, day to day on Node.js." },
      { name: "SQL", description: "Schema design, indexing and query tuning in PostgreSQL." },
      { name: "C++", description: "Used for algorithms and competitive problem solving." },
    ],
  },
  {
    icon: Server,
    title: "Backend",
    items: [
      { name: "NestJS", description: "Structured, modular services with dependency injection — my choice for larger APIs." },
      { name: "Express.js", description: "Lean REST services where a full framework would be overkill." },
      { name: "WebSockets", description: "Live market data, order books and PnL streaming at sub-100 ms latency." },
      { name: "RabbitMQ", description: "Message queues for event-driven, asynchronous workloads." },
    ],
  },
  {
    icon: Database,
    title: "Data",
    items: [
      { name: "PostgreSQL", description: "Primary datastore — 60+ entity schemas, targeted indexing, and a 19 GB migration from MongoDB." },
      { name: "Redis", description: "Caching layer behind most of my latency wins." },
      { name: "TypeORM", description: "Typed data access for NestJS and PostgreSQL services." },
      { name: "MongoDB", description: "Document store; Mongoose for schema modeling." },
    ],
  },
  {
    icon: Sparkles,
    title: "AI engineering",
    items: [
      { name: "Claude Code", description: "Agentic coding for design, implementation, review and testing — with parallel sub-agents on independent tasks." },
      { name: "Google Antigravity", description: "Agent-first IDE I use alongside Claude Code." },
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    items: [
      { name: "AWS", description: "CloudWatch for monitoring and Secrets Manager for credentials." },
      { name: "Docker", description: "Consistent dev and production environments." },
      { name: "Linux & PM2", description: "Server management and Node.js process supervision." },
    ],
  },
  {
    icon: GitBranch,
    title: "Workflow",
    items: [
      { name: "Git & CI/CD", description: "PR-based collaboration with automated pipelines." },
      { name: "React", description: "Frontend work with React.js and Redux Toolkit when the job needs it." },
    ],
  },
];

// ── Contact ───────────────────────────────────────────────────────────────

export const CONTACT_INFO_ITEMS: ContactInfoItem[] = [
  { icon: Mail, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: Phone, label: "Phone", value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: CONTACT_LOCATION },
];
