---
title: "CAOBOT"
subtitle: "Answering questions about a collective labour agreement with a reliable Zapier AI assistant"
description: "CAOBOT is a prototype AI chatbot built in Zapier that answers questions about a collective labour agreement. It uses a controlled knowledge source, avoids hallucinations with strict prompts, and includes support escalation and callback workflows through automated Zap flows."
date: "2026-03-02"
legacyId: "4"
---

# 🤖 CAOBOT — An AI Chatbot Built with Zapier

CAOBOT is a prototype AI chatbot I built using **Zapier’s Chatbot (AI Agent)** functionality. The goal of the project was to create a chatbot that can answer questions about a collective labour agreement (CAO) while remaining reliable, transparent, and easy to integrate with support workflows.

The project demonstrates how conversational AI can be combined with automation tools to create practical support systems.

## 📚 Knowledge Source and Reliability
The chatbot is built using a **retrieval-based approach**.

The entire ABU-CAO document is used as the internal knowledge source. All answers must be derived from this document, and the prompt explicitly instructs the AI not to invent information.

If the requested information cannot be found in the source document, the chatbot responds with a fixed fallback message:

> “Sorry, I don’t know the answer. If you type ‘support’, a button will appear that allows you to contact a human colleague.”

This approach prevents hallucinations and ensures that answers remain trustworthy.

## 🛠️ Helpdesk Escalation
When a user types **“support”**, the chatbot presents a button that allows the user to escalate the conversation to a human colleague.

Clicking this button triggers a Zap workflow. The relevant chat information is captured and processed in the following steps, allowing support staff to quickly see the context of the request.

This demonstrates how AI chat interfaces can seamlessly integrate with human support processes.

## ☎️ Callback Requests
The chatbot can also initiate a **callback request flow**.

When the user types **“telefoon”**, a form appears where the user can request a phone call. The submitted data is stored in a Zapier Table.

When a new entry is created or updated in this table, a Zap automatically triggers a follow-up action. In the prototype, this results in an email notification containing the relevant contact details.

## 🗂️ Data Processing
In this prototype, data is logged in two places:

- Zapier Tables  
- Email notifications  

This setup demonstrates that:
- Structured data can be extracted from AI conversations  
- The data can automatically trigger downstream workflows  
- Escalation processes are technically straightforward to automate  

The architecture is modular, meaning integrations with other systems can easily be added later.

## 🔌 Potential Integrations
One logical next step would be integration with a ticketing system such as **Topdesk**.

The Zap workflow is already structured so that a ticketing integration could:
- Automatically create a support ticket  
- Include the chat context  
- Send status updates back to the user  

In this prototype, logging to a table serves as proof that the integration can be implemented without major architectural changes.

## 📊 Improving the User Experience
Another interesting direction is using **graphical decision flows**.

Large policy documents often contain decision trees. Presenting these as structured interactive flows — instead of pure chat responses — could significantly improve the user experience.

Tools like Zapier Interfaces or conditional logic within Zap workflows could support this.

## 🌍 Language Support
One challenge encountered during development was multilingual responses. The chatbot tended to continue answering in Dutch even when another language was requested.

A potential solution would be to implement a language selection trigger. For example, clicking a button such as **“Auf Deutsch bitte”** could trigger a Zap that generates a translated response before sending it back to the chatbot interface.

## 🧪 First Prototype Attempt
Before using Zapier’s built-in chatbot, the initial approach involved sending POST requests from Postman to a Zapier webhook.

While this worked for capturing incoming messages and generating responses, it became difficult to reliably return the AI-generated answer back to the user interface.

That realization led to the discovery of Zapier’s native chatbot functionality, which turned out to be a much better fit for this use case.

## 🚀 A Practical Automation Example
CAOBOT shows how conversational AI can be combined with automation tools to build useful internal support systems.

The project highlights a simple but powerful idea: AI chats become much more valuable when they are connected to real workflows.
