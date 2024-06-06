---
editUrl: false
next: true
prev: true
title: "resolveKey"
---

> **resolveKey**(`keyUri`, `expectedVerificationMethod`?): `Promise`\<`ResolvedDidKey`\>

Resolve a DID key URI to the key details.

## Parameters

• **keyUri**: \`did:cord:3$\{string\}#$\{string\}\`

The DID key URI.

• **expectedVerificationMethod?**: `any`

Optional key relationship the key has to belong to.

## Returns

`Promise`\<`ResolvedDidKey`\>

The details associated with the key.

## Source

[did/src/DidResolver/DidResolver.ts:175](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidResolver/DidResolver.ts#L175)
