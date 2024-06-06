---
editUrl: false
next: true
prev: true
title: "DidResolutionDocumentMetadata"
---

> **DidResolutionDocumentMetadata**: `object`

DID resolution metadata that includes a subset of the properties defined in the [W3C proposed standard](https://www.w3.org/TR/did-core/#did-resolution).

## Type declaration

### canonicalId?

> `optional` **canonicalId**: [`DidUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/diduri/)

If present, it indicates that the resolved by DID should be treated as if it were the DID as specified in this property.

### deactivated

> **deactivated**: `boolean`

A boolean flag indicating whether the resolved DID has been deactivated.

## Source

[types/src/DidResolver.ts:16](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/DidResolver.ts#L16)
