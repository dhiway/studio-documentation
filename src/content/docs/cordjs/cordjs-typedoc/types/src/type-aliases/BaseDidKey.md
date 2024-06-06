---
editUrl: false
next: true
prev: true
title: "BaseDidKey"
---

> **BaseDidKey**: `object`

The SDK-specific base details of a DID key.

## Type declaration

### id

> **id**: [`UriFragment`](/cordjs/cordjs-typedoc/types/src/type-aliases/urifragment/)

Relative key URI: `#` sign followed by fragment part of URI.

### includedAt?

> `optional` **includedAt**: `BN`

The inclusion block of the key, if stored on chain.

### publicKey

> **publicKey**: `Uint8Array`

The public key material.

### type

> **type**: `string`

The type of the key.

## Source

[types/src/DidDocument.ts:85](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/DidDocument.ts#L85)
