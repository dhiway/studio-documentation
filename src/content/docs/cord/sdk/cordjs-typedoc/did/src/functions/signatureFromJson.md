---
editUrl: false
next: true
prev: true
title: "signatureFromJson"
---

> **signatureFromJson**(`input`): `Pick`\<[`SignResponseData`](/cordjs/cordjs-typedoc/types/src/interfaces/signresponsedata/), `"keyUri"` \| `"signature"`\>

Deserializes a [[DidSignature]] for signature verification.
Handles backwards compatibility to an older version of the interface where the `keyUri` property was called `keyId`.

## Parameters

• **input**: [`DidSignature`](/cordjs/cordjs-typedoc/types/src/type-aliases/didsignature/)

A [[DidSignature]] object.

## Returns

`Pick`\<[`SignResponseData`](/cordjs/cordjs-typedoc/types/src/interfaces/signresponsedata/), `"keyUri"` \| `"signature"`\>

The deserialized DidSignature where the signature is represented as a Uint8Array.

## Source

[did/src/Did.signature.ts:117](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.signature.ts#L117)
