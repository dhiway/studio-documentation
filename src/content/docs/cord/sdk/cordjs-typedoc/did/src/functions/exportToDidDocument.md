---
editUrl: false
next: true
prev: true
title: "exportToDidDocument"
---

> **exportToDidDocument**(`did`, `mimeType`): [`ConformingDidDocument`](/cordjs/cordjs-typedoc/types/src/type-aliases/conformingdiddocument/)

Export a [[DidDocument]] to a W3C-spec conforming DID Document in the format provided.

## Parameters

• **did**: `DidDocument`

The [[DidDocument]].

• **mimeType**: `"application/json"` \| `"application/ld+json"`

The format for the output DID Document. Accepted values are `application/json` and `application/ld+json`.

## Returns

[`ConformingDidDocument`](/cordjs/cordjs-typedoc/types/src/type-aliases/conformingdiddocument/)

The DID Document formatted according to the mime type provided, or an error if the format specified is not supported.

## Source

[did/src/DidDocumentExporter/DidDocumentExporter.ts:96](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidDocumentExporter/DidDocumentExporter.ts#L96)
