---
editUrl: false
next: true
prev: true
title: "keyToResolvedKey"
---

> **keyToResolvedKey**(`key`, `did`): `ResolvedDidKey`

Converts the DID key in the format returned by `resolveKey()`, useful for own implementations of `resolveKey`.

## Parameters

• **key**: [`DidKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/didkey/)

The DID key in the SDK format.

• **did**: \`did:cord:3$\{string\}\`

The DID the key belongs to.

## Returns

`ResolvedDidKey`

The key in the resolveKey-format.

## Source

[did/src/DidResolver/DidResolver.ts:141](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidResolver/DidResolver.ts#L141)
