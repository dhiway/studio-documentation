---
editUrl: false
next: true
prev: true
title: "DID_CONTEXTS"
---

> `const` **DID\_CONTEXTS**: `any`

An object containing static copies of JSON-LD context files relevant to DID documents, of the form <context URL> -> context.
These context definitions are not supposed to change; therefore, a cached version can (and should) be used to avoid unexpected changes in definitions.

## Source

[did/src/DidDocumentExporter/DidContexts.ts:29](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidDocumentExporter/DidContexts.ts#L29)
