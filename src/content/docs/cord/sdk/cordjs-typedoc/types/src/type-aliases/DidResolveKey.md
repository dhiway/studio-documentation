---
editUrl: false
next: true
prev: true
title: "DidResolveKey"
---

> **DidResolveKey**: (`didUri`, `expectedVerificationMethod`?) => `Promise`\<`ResolvedDidKey`\>

Resolves a DID URI identifying a public key associated with a DID.

## Parameters

• **didUri**: [`DidResourceUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/didresourceuri/)

A DID URI identifying a public key associated with a DID through the DID document.

• **expectedVerificationMethod?**: `KeyRelationship`

## Returns

`Promise`\<`ResolvedDidKey`\>

## Source

[types/src/DidResolver.ts:68](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/DidResolver.ts#L68)
