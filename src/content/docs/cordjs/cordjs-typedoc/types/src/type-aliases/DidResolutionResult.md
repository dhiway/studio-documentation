---
editUrl: false
next: true
prev: true
title: "DidResolutionResult"
---

> **DidResolutionResult**: `object`

The result of a DID resolution.

It includes the DID Document, and optional document resolution metadata.

## Type declaration

### didName?

> `optional` **didName**: `string`

The DID's Name, if any.

### document?

> `optional` **document**: `DidDocument`

The resolved DID document. It is undefined if the DID has been upgraded or deleted.

### metadata

> **metadata**: [`DidResolutionDocumentMetadata`](/cordjs/cordjs-typedoc/types/src/type-aliases/didresolutiondocumentmetadata/)

The DID resolution metadata.

## Source

[types/src/DidResolver.ts:32](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/DidResolver.ts#L32)
