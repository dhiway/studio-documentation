---
editUrl: false
next: true
prev: true
title: "signStr"
---

> **signStr**(`message`, `signKeyPair`): `string`

Signs a message. Returns signature string.

## Parameters

• **message**: `any`

String or byte array to be signed.

• **signKeyPair**: `KeyringPair`

KeyringPair used for signing.

## Returns

`string`

Signature over message as hex string.

## Source

[utils/src/Crypto.ts:111](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Crypto.ts#L111)
