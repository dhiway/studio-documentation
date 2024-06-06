---
editUrl: false
next: true
prev: true
title: "verifyDidSignature"
---

> **verifyDidSignature**(`input`): `Promise`\<`void`\>

Verify a DID signature given the key URI of the signature.
A signature verification returns false if a migrated and then deleted DID is used.

## Parameters

• **input**: `DidSignatureVerificationInput`

Object wrapping all input.

## Returns

`Promise`\<`void`\>

## Source

[did/src/Did.signature.ts:53](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.signature.ts#L53)
