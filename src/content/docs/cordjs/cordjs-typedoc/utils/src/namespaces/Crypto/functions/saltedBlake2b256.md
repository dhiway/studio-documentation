---
editUrl: false
next: true
prev: true
title: "saltedBlake2b256"
---

> **saltedBlake2b256**(`value`, `nonce`): `HexString`

Default hasher for [[hashStatements]].

## Parameters

• **value**: `string`

String to be hashed.

• **nonce**: `string`= `''`

Optional nonce (as string) used to obscure hashed contents.

## Returns

`HexString`

256 bit blake2 hash as hex string.

## Source

[utils/src/Crypto.ts:312](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Crypto.ts#L312)
