---
editUrl: false
next: true
prev: true
title: "naclBoxPairFromSecret"
---

> **naclBoxPairFromSecret**(`secret`): `nacl.BoxKeyPair`

Creates a new public/secret box keypair from a secret.

## Parameters

• **secret**: `Uint8Array`

The secret.

## Returns

`nacl.BoxKeyPair`

An object containing a box `publicKey` & `secretKey` generated from the supplied secret.

## Source

[utils/src/Crypto.ts:52](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Crypto.ts#L52)
