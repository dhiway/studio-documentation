---
editUrl: false
next: true
prev: true
title: "authorizeBatch"
---

> **authorizeBatch**(`input`): `Promise`\<`SubmittableExtrinsic`\>

Authorizes/signs a list of extrinsics grouping them in batches by required key type.

## Parameters

• **input**

The object with named parameters.

• **input.batchFunction**: `SubmittableExtrinsicFunction`\<`"promise"`\>

The batch function to use, for example `api.tx.utility.batchAll`.

• **input.did**: \`did:cord:3$\{string\}\`

The DID document.

• **input.extrinsics**

The array of unsigned extrinsics to sign.

• **input.nonce?**: `any`

The optional nonce to use for the first batch, next batches will use incremented value.

• **input.sign**: [`SignExtrinsicCallback`](/cordjs/cordjs-typedoc/types/src/type-aliases/signextrinsiccallback/)

The callback to sign the operation.

• **input.submitter**: \`3$\{string\}\`

The account to bind the DID operation to (to avoid MitM and replay attacks).

## Returns

`Promise`\<`SubmittableExtrinsic`\>

The DID-signed submittable extrinsic.

## Source

[did/src/DidDetails/FullDidDetails.ts:197](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidDetails/FullDidDetails.ts#L197)
