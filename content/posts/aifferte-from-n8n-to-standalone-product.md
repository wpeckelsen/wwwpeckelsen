---
title: "Aifferte: From n8n to Standalone Product"
subtitle: "Productizing an initial automation experiment into a focused AI-powered product for small businesses"
description: "Aifferte started as a simple automation built in n8n to help handle repetitive customer emails. Over time, that initial workflow evolved into something more structured and capable. Now, Aifferte is becoming a standalone product based on that original idea—designed to take over the manual work of answering common questions like pricing and policies, and turn it into a reliable, automated process."
date: "2026-03-31"
legacyId: "7"
---

# Aifferte: Automating the Inbox for Small Businesses

Aifferte didn’t start as a product. It started as a workflow in n8n.

What began as a simple experiment to handle repetitive email tasks has grown into something more intentional — a standalone system built on the same core idea: reducing the time spent answering the same questions over and over again.

---

If you run a small business, your inbox tends to follow a familiar pattern.

Not chaos — repetition.

The same questions keep coming back:

- *“How much does it cost?”*  
- *“What’s your return policy?”*  
- *“Can I cancel my subscription?”*

Individually, they’re quick to answer. But together, they quietly take up a lot of time.

Aifferte grew out of the need to solve exactly that — first as an n8n flow, and now as a dedicated product.

---

## What is Aifferte?

Aifferte is AI-powered email automation for small businesses, originally built from an n8n workflow and now evolving into a standalone system.

Instead of manually replying to repetitive questions, Aifferte reads incoming emails, understands what they’re asking, and prepares a response based on your own knowledge.

It doesn’t guess. It doesn’t make things up. It works from your actual information — your pricing, your policies, your answers.

The result is simple:  
you stay in control, while the repetitive work is handled for you.

---

## How it works

At its core, Aifferte follows the same structure it was first built on in n8n:

Poll inbox → Classify email → Retrieve knowledge → Generate reply → Save draft


Here’s what that looks like in practice:

1. It checks your inbox (Gmail or Outlook) for new messages  
2. It classifies each email — is it about pricing, policies, or something else?  
3. If relevant, it retrieves the right information from your knowledge base  
4. It generates a context-aware reply  
5. Instead of sending anything automatically, it saves the response as a draft  

That draft is yours to review, edit, or send — just like in the original n8n setup, but with more structure and control around it.

---

## Noise-free by design

One of the key ideas carried over from the n8n workflow is restraint.

Not every email should trigger a response.

Some messages are irrelevant. Others are unclear. Some don’t match any known context.

In those cases, Aifferte simply does nothing.

That means:
- No unnecessary drafts  
- No incorrect assumptions  
- No clutter in your inbox  

Only useful, relevant output makes it through.

---

## Tech stack

Aifferte is built with a modern and lightweight stack:

| Layer | Technology |
|------|-----------|
| Runtime | Node.js + TypeScript |
| Framework | Express 5 |
| AI | OpenAI (mocked in development) |
| Inbox | Gmail / Outlook (mocked in development) |
| Database | Supabase (PostgreSQL) |

The focus is less on complexity and more on making something reliable and understandable — a natural evolution from the flexibility of n8n into something more productized.

---

## Why “Aifferte”?

The name combines **AI** with the Dutch word *offerte* — meaning a price quote or business proposal.

Together, it reflects the idea behind both the original n8n workflow and the product that followed:

> Using AI to generate clear, structured, and reliable responses — like a well-prepared business offer.

---

Aifferte is still evolving, but the direction is clear:  
take what worked in a flexible workflow, and turn it into a focused tool that makes email less repetitive, and more manageable.

