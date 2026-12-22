# Knowledge Desk

![Knowledge Desk search workspace](knowledge-desk.jpg)

A responsive, standalone information-retrieval workspace for business knowledge bases. Designed as a portfolio implementation, created with AI assistance.

## Run
Open `index.html` in any modern browser. No network, server, account, dependency or API key is needed.

## What works
- Six fictional policy documents indexed into twelve passages.
- Custom queries and four example questions.
- Ranked evidence excerpts with source ID, passage number, matched terms and BM25 relevance scores.
- No-match and partial-match handling.
- Add up to ten custom fictional documents during the session, reindex, and reset.
- Download the current answer and supporting sources as text.
- Responsive design.

## Algorithm
Tokenize title and passage, lowercase, remove common stopwords and normalize basic plurals. Build passage term-frequency dictionaries and collection document-frequency counts. BM25 computes the sum of inverse-document-frequency-weighted, length-normalized, saturating term frequencies for each query term (k1=1.5, b=0.75). Select the top three nonzero results. Extract the highest-ranking passage, identify each source and matched terms; no language generation or fabricated citations.

## Limitations
This is a demonstration of lexical information retrieval with synthetic content, not a live LLM, verified enterprise search, or production support chatbot. Exact-term matching may miss synonyms or nuanced questions; low overlap is indicated. Scores are not confidence probabilities. Custom data is volatile and stays in the browser session. Do not enter sensitive data. A production system would use authenticated access, document-level authorization, secure ingestion, better tokenization, retrieval evaluation, and potentially semantic embeddings or an LLM grounded on verified passages.

## Tests
Run `node tests.js`. Tests verify representative queries, no-match behavior, ranked-source ordering and adding a custom document. 

The test suite also exercises all interactive controls using a lightweight simulated DOM harness. It does not establish browser layout or a physical phone render.
