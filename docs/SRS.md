# Software Requirements Specification (SRS)

## Website Chatbot Generator

---

**Document Version:** 1.0  
**Date:** November 17, 2025  
**Project:** Website Chatbot Generator  
**Authors:** Development Team

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [System Features](#3-system-features)
4. [External Interface Requirements](#4-external-interface-requirements)
5. [System Requirements](#5-system-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Use Cases](#7-use-cases)
8. [Data Flow Diagrams](#8-data-flow-diagrams)

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) document provides a comprehensive description of the Website Chatbot Generator system. The system enables users to create intelligent chatbots from website content using Retrieval-Augmented Generation (RAG) technology.

### 1.2 Scope

The Website Chatbot Generator is a full-stack web application that:

- Scrapes and processes website content
- Generates embeddings using OpenAI's embedding models
- Stores vectors in Pinecone database
- Provides an AI-powered chatbot interface for querying website content
- Supports multiple chatbot instances through namespaces

### 1.3 Definitions, Acronyms, and Abbreviations

- **RAG**: Retrieval-Augmented Generation
- **API**: Application Programming Interface
- **LLM**: Large Language Model
- **NLP**: Natural Language Processing
- **REST**: Representational State Transfer
- **SSE**: Server-Sent Events
- **UI**: User Interface

### 1.4 References

- OpenAI API Documentation
- Pinecone Vector Database Documentation
- React Documentation
- Express.js Documentation

---

## 2. Overall Description

### 2.1 Product Perspective

The Website Chatbot Generator is a standalone system that integrates with:

- OpenAI API for embeddings and chat completions
- Pinecone vector database for storing and querying embeddings
- External websites for content scraping

### 2.2 Product Functions

The main functions of the system include:

1. **Website Scraping**

   - Extract text content from websites
   - Support for both static and dynamic websites
   - Crawl multiple pages within a domain
   - Clean and structure content

2. **Content Processing**

   - Split content into manageable chunks
   - Generate vector embeddings
   - Store in vector database with metadata

3. **Chatbot Interface**

   - Accept user queries
   - Retrieve relevant context using semantic search
   - Generate accurate responses using RAG
   - Stream responses in real-time
   - Provide source citations

4. **Multi-tenancy**
   - Support multiple chatbot instances
   - Namespace-based isolation

### 2.3 User Classes and Characteristics

**Primary Users:**

- Business owners creating customer support chatbots
- Content creators building interactive documentation
- Developers integrating AI assistants
- Educators creating educational chatbots

**Technical Expertise:** Varies from non-technical to technical users

### 2.4 Operating Environment

- **Backend**: Node.js v18+ runtime
- **Frontend**: Modern web browsers (Chrome, Firefox, Safari, Edge)
- **Deployment**: Cloud infrastructure (AWS, Azure, GCP)
- **External Services**: OpenAI API, Pinecone

### 2.5 Design and Implementation Constraints

- Requires OpenAI API key with sufficient quota
- Requires Pinecone account and index setup
- Limited by website scraping permissions (robots.txt)
- Processing time depends on website size
- Token limits for LLM responses

---

## 3. System Features

### 3.1 Website Scraping

**Priority:** High  
**Description:** Extract and process content from websites

**Functional Requirements:**

**FR-3.1.1** The system shall accept a valid URL as input  
**FR-3.1.2** The system shall support both HTTP and HTTPS protocols  
**FR-3.1.3** The system shall crawl up to a configurable depth (default: 2 levels)  
**FR-3.1.4** The system shall extract text content from HTML pages  
**FR-3.1.5** The system shall remove non-content elements (scripts, styles, navigation)  
**FR-3.1.6** The system shall support scraping up to 50 pages per request  
**FR-3.1.7** The system shall provide both synchronous and asynchronous scraping modes  
**FR-3.1.8** The system shall handle timeouts gracefully (30 seconds default)

### 3.2 Embedding Generation

**Priority:** High  
**Description:** Convert text content into vector embeddings

**Functional Requirements:**

**FR-3.2.1** The system shall split content into chunks (1000 characters default)  
**FR-3.2.2** The system shall apply overlap between chunks (200 characters default)  
**FR-3.2.3** The system shall use OpenAI's text-embedding-3-small model  
**FR-3.2.4** The system shall process embeddings in batches of 100  
**FR-3.2.5** The system shall preserve metadata for each chunk  
**FR-3.2.6** The system shall handle API rate limits appropriately

### 3.3 Vector Storage

**Priority:** High  
**Description:** Store and manage embeddings in vector database

**Functional Requirements:**

**FR-3.3.1** The system shall store vectors in Pinecone database  
**FR-3.3.2** The system shall support namespace-based organization  
**FR-3.3.3** The system shall store metadata with each vector  
**FR-3.3.4** The system shall support upsert operations  
**FR-3.3.5** The system shall support deletion by ID or namespace  
**FR-3.3.6** The system shall provide index statistics

### 3.4 RAG-Powered Chat

**Priority:** High  
**Description:** Answer user queries using RAG pipeline

**Functional Requirements:**

**FR-3.4.1** The system shall accept natural language queries  
**FR-3.4.2** The system shall retrieve top-K relevant chunks (default: 5)  
**FR-3.4.3** The system shall filter results by similarity threshold (default: 0.7)  
**FR-3.4.4** The system shall construct context from retrieved chunks  
**FR-3.4.5** The system shall generate responses using GPT-4 Turbo  
**FR-3.4.6** The system shall stream responses in real-time  
**FR-3.4.7** The system shall provide source citations  
**FR-3.4.8** The system shall indicate when information is not available

### 3.5 User Interface

**Priority:** High  
**Description:** Provide intuitive web interface

**Functional Requirements:**

**FR-3.5.1** The system shall provide a URL input form  
**FR-3.5.2** The system shall display scraping progress  
**FR-3.5.3** The system shall provide a chat interface  
**FR-3.5.4** The system shall display messages with timestamps  
**FR-3.5.5** The system shall show typing indicators during processing  
**FR-3.5.6** The system shall render markdown in responses  
**FR-3.5.7** The system shall display clickable source links  
**FR-3.5.8** The system shall support keyboard navigation (Enter to send)

---

## 4. External Interface Requirements

### 4.1 User Interfaces

**UI-1: Home Page**

- URL input field
- Namespace input field (optional)
- Submit button
- Progress indicators
- Error/success messages

**UI-2: Chat Page**

- Message list with scrolling
- Message input box
- Send button
- Source citations
- Navigation header

### 4.2 Hardware Interfaces

No direct hardware interfaces required. System runs on standard server hardware.

### 4.3 Software Interfaces

**SI-1: OpenAI API**

- Protocol: HTTPS/REST
- Purpose: Generate embeddings and chat completions
- Data: JSON requests/responses

**SI-2: Pinecone API**

- Protocol: HTTPS/REST
- Purpose: Store and query vector embeddings
- Data: JSON with binary vectors

**SI-3: Target Websites**

- Protocol: HTTP/HTTPS
- Purpose: Scrape content
- Data: HTML documents

### 4.4 Communication Interfaces

**Network Protocols:**

- HTTP/HTTPS for API communication
- WebSocket/SSE for streaming responses
- TCP/IP for database connections

**Data Formats:**

- JSON for API requests/responses
- HTML for scraped content
- Vector arrays for embeddings

---

## 5. System Requirements

### 5.1 Functional Requirements Summary

| ID    | Requirement                            | Priority |
| ----- | -------------------------------------- | -------- |
| FR-1  | System shall scrape website content    | High     |
| FR-2  | System shall generate embeddings       | High     |
| FR-3  | System shall store vectors in database | High     |
| FR-4  | System shall retrieve relevant context | High     |
| FR-5  | System shall generate AI responses     | High     |
| FR-6  | System shall stream responses          | Medium   |
| FR-7  | System shall provide source citations  | Medium   |
| FR-8  | System shall support namespaces        | Medium   |
| FR-9  | System shall handle errors gracefully  | High     |
| FR-10 | System shall validate inputs           | High     |

---

## 6. Non-Functional Requirements

### 6.1 Performance Requirements

**NFR-6.1.1** The system shall process URLs within 5 minutes for typical websites  
**NFR-6.1.2** The system shall respond to chat queries within 5 seconds  
**NFR-6.1.3** The system shall support at least 100 concurrent users  
**NFR-6.1.4** The system shall maintain 99% uptime

### 6.2 Security Requirements

**NFR-6.2.1** API keys shall be stored securely in environment variables  
**NFR-6.2.2** The system shall use HTTPS for all external communication  
**NFR-6.2.3** The system shall implement CORS policies  
**NFR-6.2.4** The system shall sanitize user inputs  
**NFR-6.2.5** The system shall implement rate limiting

### 6.3 Reliability Requirements

**NFR-6.3.1** The system shall gracefully handle API failures  
**NFR-6.3.2** The system shall implement retry mechanisms  
**NFR-6.3.3** The system shall log errors for debugging  
**NFR-6.3.4** The system shall validate data at all boundaries

### 6.4 Maintainability Requirements

**NFR-6.4.1** Code shall follow consistent style guidelines  
**NFR-6.4.2** Functions shall be modular and reusable  
**NFR-6.4.3** System shall include comprehensive documentation  
**NFR-6.4.4** Configuration shall be externalized

### 6.5 Scalability Requirements

**NFR-6.5.1** The system shall support horizontal scaling  
**NFR-6.5.2** The system shall handle increasing data volumes  
**NFR-6.5.3** The system shall support multiple namespaces

### 6.6 Usability Requirements

**NFR-6.6.1** The UI shall be intuitive for non-technical users  
**NFR-6.6.2** The system shall provide clear error messages  
**NFR-6.6.3** The system shall respond to user actions immediately  
**NFR-6.6.4** The system shall be accessible (WCAG 2.1 AA)

---

## 7. Use Cases

### Use Case 1: Create Chatbot from Website

**Actor:** User  
**Preconditions:** User has a website URL  
**Main Flow:**

1. User navigates to home page
2. User enters website URL
3. User optionally specifies namespace
4. User clicks "Create Chatbot"
5. System validates URL
6. System scrapes website content
7. System generates embeddings
8. System stores vectors in database
9. System displays success message
10. System redirects to chat interface

**Alternative Flows:**

- 5a. Invalid URL: Display error message
- 6a. Scraping fails: Display error and suggest retry
- 7a. API quota exceeded: Display informative error

**Postconditions:** Chatbot is created and ready for queries

### Use Case 2: Ask Question

**Actor:** User  
**Preconditions:** Chatbot has been created  
**Main Flow:**

1. User types question in input box
2. User presses Enter or clicks Send
3. System displays user message
4. System generates query embedding
5. System retrieves relevant context
6. System generates AI response
7. System streams response to user
8. System displays source citations

**Alternative Flows:**

- 5a. No relevant context found: Display "no information" message
- 6a. API error: Display error message

**Postconditions:** User receives answer with sources

### Use Case 3: View Source

**Actor:** User  
**Preconditions:** Response includes sources  
**Main Flow:**

1. User clicks source link
2. System opens source URL in new tab

**Postconditions:** User views original content

---

## 8. Data Flow Diagrams

### Level 0 DFD (Context Diagram)

```
[User] --> (Website Chatbot System) <--> [OpenAI API]
                    |
                    v
             [Pinecone DB]
                    ^
                    |
           [Target Website]
```

### Level 1 DFD (Main Processes)

```
[User] --URL--> [1. Scraping Module]
                        |
                        v scraped content
                [2. Embedding Module]
                        |
                        v embeddings
                [3. Vector Storage]
                        ^
                        |
[User] --query--> [4. RAG Pipeline] --context--> [5. LLM]
                        |
                        v
                [User] <--response
```

### Data Dictionary

**Website Content:**

- url: String
- title: String
- content: String
- metadata: Object

**Embedding:**

- id: String
- vector: Float32Array[1536]
- metadata: Object

**Chat Message:**

- id: Number
- text: String
- isUser: Boolean
- sources: Array
- timestamp: Date

---

## Appendix A: System Architecture

### Technology Stack

**Backend:**

- Node.js + Express.js
- Cheerio / Puppeteer
- OpenAI SDK
- Pinecone SDK

**Frontend:**

- React 18
- Vite
- TailwindCSS
- Axios

**Infrastructure:**

- Vector Database: Pinecone
- LLM Provider: OpenAI
- Hosting: Cloud platform (AWS/Azure/GCP)

---

## Appendix B: Glossary

- **Chunk**: A segment of text content (typically 1000 characters)
- **Embedding**: A numerical vector representation of text
- **Namespace**: A logical grouping of vectors in the database
- **RAG**: Process of retrieving relevant information before generating responses
- **Semantic Search**: Finding information based on meaning rather than keywords
- **Vector Database**: Database optimized for storing and querying embeddings

---

**Document End**
