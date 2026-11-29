# PRODUCT.md — <Product name>

> Copy this file into the product repository root (or `docs/`). Fill it with facts, not aspirations. Every claim must cite evidence: code path, data model, real usage, screenshot, or user statement. If a fact is unknown, write UNKNOWN.

## Platform

<web / desktop / mobile / embedded; primary viewport; supported range>

## Users

Who uses this, in what situation, on what device. One paragraph per primary user group. No invented personas.

## Product purpose

What decision or task the product exists to support. What “success” looks like in observable terms.

## Core objects

| Object | What it is | Main states | Owner |
|---|---|---|---|
| | | | |

Mark the **main object** for each page/view.

## User tasks (ranked)

1. <task statement: who + situation + decision/action + result>
2. …

For each task: frequency, urgency, cost of error, current workaround.

## Page → archetype map

| Page/route | User task | Archetype (A/B/C/D) | Main object | Primary action |
|---|---|---|---|---|
| | | | | |

## State inventory

For the main object: true zero, loading, UNKNOWN, unauthorized, error, unconfigured, blocked, normal, busy, completed. Describe what the user must see in each. Identify any state that must never be shown as success.

## Constraints

Stack, token/component version, auth, routes, performance, accessibility, legal/licensing, data that must not leave the machine.

## Evidence on hand

Real screenshots, recordings, data samples, computed styles, user statements. Mark what is not verified.

## Non-goals

What this product deliberately does not do. What must not be added “because a dashboard usually has it”.

## Open questions

Only questions that materially change the design. Ask once.
