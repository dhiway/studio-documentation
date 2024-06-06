---
editUrl: false
next: true
prev: true
title: "getDidUriFromKey"
---

> **getDidUriFromKey**(`key`): [`DidUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/diduri/)

Builds the URI of a DID if it is created with the authentication key provided.

## Parameters

• **key**: `Pick`\<[`DidVerificationKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/didverificationkey/), `"type"` \| `"publicKey"`\>

The key that will be used as DID authentication key.

## Returns

[`DidUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/diduri/)

The expected DID URI.

## Source

[did/src/Did.utils.ts:160](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.utils.ts#L160)
