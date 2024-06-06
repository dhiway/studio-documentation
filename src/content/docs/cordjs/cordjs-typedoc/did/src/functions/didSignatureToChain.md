---
editUrl: false
next: true
prev: true
title: "didSignatureToChain"
---

> **didSignatureToChain**(`key`, `signature`): `EncodedSignature`

Compiles an enum-type key-value pair representation of a signature created with a DID verification method. Required for creating DID signed extrinsics.

## Parameters

• **key**: [`DidVerificationKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/didverificationkey/)

Object describing data associated with a public key.

• **signature**: `Uint8Array`

Object containing a signature generated with a DID associated public key.

## Returns

`EncodedSignature`

Data restructured to allow SCALE encoding by polkadot api.

## Source

[did/src/Did.chain.ts:474](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.chain.ts#L474)
