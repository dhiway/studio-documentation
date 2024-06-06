---
editUrl: false
next: true
prev: true
title: "makeKeypairFromSeed"
---

> **makeKeypairFromSeed**\<`KeyType`\>(`seed`, `type`?): `CordKeyringPair` & `object`

Generate typed CORD blockchain keypair from a seed or random data.

## Type parameters

• **KeyType** *extends* `Exclude`\<`KeyringPair`, `"ethereum"`\> = `"ed25519"`

## Parameters

• **seed**: `any`= `undefined`

The keypair seed, only optional in the tests.

• **type?**: `KeyType`

Optional type of the keypair.

## Returns

`CordKeyringPair` & `object`

The keypair.

## Source

[utils/src/Crypto.ts:366](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Crypto.ts#L366)
