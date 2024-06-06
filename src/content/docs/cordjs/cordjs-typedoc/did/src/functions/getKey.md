---
editUrl: false
next: true
prev: true
title: "getKey"
---

> **getKey**(`did`, `id`): [`DidKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/didkey/) \| `undefined`

Returns a key with a given id, if associated with this DID.

## Parameters

• **did**: `any`

The DID data.

• **id**: \`#$\{string\}\`

Key id (not the full key uri).

## Returns

[`DidKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/didkey/) \| `undefined`

The respective public key data or undefined.

## Source

[did/src/DidDetails/DidDetails.ts:31](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidDetails/DidDetails.ts#L31)
