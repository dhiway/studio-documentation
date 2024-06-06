---
editUrl: false
next: true
prev: true
title: "ConformingDidKey"
---

> **ConformingDidKey**: `object`

A spec-compliant description of a DID key.

## Type declaration

### controller

> **controller**: [`DidUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/diduri/)

The key controller, in the form of <did_subject>.

### id

> **id**: [`DidResourceUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/didresourceuri/)

The full key URI, in the form of <did>#<key_id>.

### publicKeyBase58

> **publicKeyBase58**: `string`

The base58-encoded public component of the key.

### type

> **type**: `ConformingDidDocumentKeyType`

The key type signalling the intended signing/encryption algorithm for the use of this key.

## Source

[types/src/DidDocumentExporter.ts:37](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/DidDocumentExporter.ts#L37)
