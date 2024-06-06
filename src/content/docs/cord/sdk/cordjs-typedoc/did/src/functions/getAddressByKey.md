---
editUrl: false
next: true
prev: true
title: "getAddressByKey"
---

> **getAddressByKey**(`input`): `CordAddress`

Internal: derive the address part of the DID when it is created from authentication key.

## Parameters

• **input**: `Pick`\<[`DidVerificationKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/didverificationkey/), `"type"` \| `"publicKey"`\>

The authentication key.

## Returns

`CordAddress`

The expected address of the DID.

## Source

[did/src/Did.utils.ts:126](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.utils.ts#L126)
