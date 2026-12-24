---
title: "Grocery App Fink"
subtitle: ".NET API, with OpenFoodFacts and AI enhancement"
description: "Fink API is a backend for a grocery price-tracking app that lets users scan barcodes and compare prices across brands and stores. It calculates price per unit, tracks price history, and finds similar products using vector search. Built with .NET 8, SQLite, and Azure."
date: "2026-01-27"
legacyId: "3"
---

# 🐤 Fink API — Building a Smarter Grocery Price Tracker

![Bananas](/images/grocery-app-fink/bananas-698608_1280.jpg)


Fink API is the backend powering a grocery price-tracking app I’m currently building. It’s designed to support a future mobile frontend (built with Expo) and exposes product, price, and store data through a set of REST endpoints.


The core idea is simple: make it easier to understand what you’re actually paying for everyday groceries — and how those prices compare across brands, products, and stores.


## 🛒 What Fink Does
At its heart, Fink lets users scan grocery barcodes and instantly get useful context about a product, including:


- Price per kilo / liter / unit, so prices are actually comparable 💰
- Similar products across nearby stores, not just exact matches 🧩
- Price history for any tracked item, making trends visible over time 📈


This is especially useful for everyday staples. Think comparing different brands of coffee beans, or noticing how the price of the same product fluctuates between supermarkets ☕️.


## 🔍 Barcode Scanning Flow
When a user scans a barcode, the app follows a fairly straightforward but efficient flow:


1. The barcode is sent to the Fink API as a string 📦
2. The API checks Fink’s own database for an existing product 🗂️
3. If the product isn’t found, the API fetches details from the OpenFoodFacts API 🌐
4. The product is then stored locally to speed up future lookups 💾


Over time, this builds a fast, self-growing product database while still relying on a solid external source for initial data.


## 🧠 Finding Related Products
One of the more interesting parts of Fink is how it handles related products.
Instead of treating every barcode as completely unique, Fink uses vector similarity search to detect products that are likely duplicates or close substitutes 🧮. Results can be grouped by similarity score, for example:


> **0.9 similarity** → near-identical products (same coffee, different packaging) 🔁  
> **0.7–0.9 similarity** → comparable alternatives (same product type, different brand) 🔄


This turns Fink into more than just a barcode scanner — it becomes a lightweight comparison engine that helps users make better decisions without wading through endless product lists.


## 📍 Store Awareness
The API already records basic user location data (latitude and longitude). In future versions, this will allow products and prices to be clustered by store location, making it possible to filter results by supermarket or region 🏪.
That’s an important step toward answering practical questions like:  


*“Is this actually cheaper at the store around the corner?”*


## ⚙️ Tech Stack
Fink is built with a fairly pragmatic, cloud-friendly stack:
- .NET 8 Web API
- SQLite
- Azure for cloud deployment ☁️
- Bicep for infrastructure as code 🧱
- OpenFoodFacts API as a product data source 🌍
- Vector embeddings / Azure AI Search for product similarity 🧮
- OAuth for authentication 🔐
- Codex / AI-assisted coding 🤖


The focus is on keeping things maintainable and scalable without over-engineering too early.


## 🚀 What’s Next
Some of the next steps I’m planning:
- Clustering products and prices by store location 🗺️
- More advanced price tracking and visualization 📊
