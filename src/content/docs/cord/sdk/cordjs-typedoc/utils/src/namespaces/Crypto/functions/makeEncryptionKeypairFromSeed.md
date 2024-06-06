---
editUrl: false
next: true
prev: true
title: "makeEncryptionKeypairFromSeed"
---

> **makeEncryptionKeypairFromSeed**(`seed`): `CordEncryptionKeypair`

Generate from a seed a x25519 keypair to be used as DID encryption key.

## Parameters

• **seed**: `any`= `undefined`

The keypair seed, only optional in the tests.

## Returns

`CordEncryptionKeypair`

The keypair.

## Source

[utils/src/Crypto.ts:393](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Crypto.ts#L393)
