---
editUrl: false
next: true
prev: true
title: "DidResolve"
---

> **DidResolve**: (`did`) => `Promise`\<[`DidResolutionResult`](/cordjs/cordjs-typedoc/types/src/type-aliases/didresolutionresult/) \| `null`\>

Resolves a DID URI, returning the full contents of the DID document.

## Parameters

• **did**: [`DidUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/diduri/)

A DID URI identifying a DID document. All additional parameters and fragments are ignored.

## Returns

`Promise`\<[`DidResolutionResult`](/cordjs/cordjs-typedoc/types/src/type-aliases/didresolutionresult/) \| `null`\>

## Source

[types/src/DidResolver.ts:59](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/DidResolver.ts#L59)
