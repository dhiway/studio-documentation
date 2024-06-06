---
editUrl: false
next: true
prev: true
title: "getDidUri"
---

> **getDidUri**(`didOrAddress`): [`DidUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/diduri/)

Builds the URI an accountswill have after it’s stored on the blockchain.

## Parameters

• **didOrAddress**: \`3$\{string\}\` \| \`did:cord:3$\{string\}\`

The URI of the account. Internally it’s used with the DID "address" as well.

## Returns

[`DidUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/diduri/)

The expected DID URI.

## Source

[did/src/Did.utils.ts:147](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.utils.ts#L147)
