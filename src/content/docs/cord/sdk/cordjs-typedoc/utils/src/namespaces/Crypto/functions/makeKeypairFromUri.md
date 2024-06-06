---
editUrl: false
next: true
prev: true
title: "makeKeypairFromUri"
---

> **makeKeypairFromUri**\<`KeyType`\>(`uri`, `type`?): `CordKeyringPair` & `object`

Generate typed CORD blockchain keypair from a polkadot keypair URI.

## Type parameters

• **KeyType** *extends* `Exclude`\<`KeyringPair`, `"ethereum"`\> = `"ed25519"`

## Parameters

• **uri**: `string`

The URI.

• **type?**: `KeyType`

Optional type of the keypair.

## Returns

`CordKeyringPair` & `object`

The keypair.

## Source

[utils/src/Crypto.ts:380](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Crypto.ts#L380)
