---
editUrl: false
next: true
prev: true
title: "resolve"
---

> **resolve**(`did`): `Promise`\<[`DidResolutionResult`](/cordjs/cordjs-typedoc/types/src/type-aliases/didresolutionresult/) \| `null`\>

Resolve a DID URI to the DID document and its metadata.

The URI can also identify a key or a service, but it will be ignored during resolution.

## Parameters

• **did**: \`did:cord:3$\{string\}\`

The subject's DID.

## Returns

`Promise`\<[`DidResolutionResult`](/cordjs/cordjs-typedoc/types/src/type-aliases/didresolutionresult/) \| `null`\>

The details associated with the DID subject.

## Source

[did/src/DidResolver/DidResolver.ts:29](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidResolver/DidResolver.ts#L29)
