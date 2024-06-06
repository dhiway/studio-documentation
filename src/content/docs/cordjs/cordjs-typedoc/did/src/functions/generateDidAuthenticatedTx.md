---
editUrl: false
next: true
prev: true
title: "generateDidAuthenticatedTx"
---

> **generateDidAuthenticatedTx**(`params`): `Promise`\<`SubmittableExtrinsic`\>

DID related operations on the CORD blockchain require authorization by a DID. This is realized by requiring that relevant extrinsics are signed with a key featured by a DID as a verification method.
Such extrinsics can be produced using this function.

## Parameters

• **params**: `AuthorizeCallInput` & `SigningOptions`

Object wrapping all input to the function.

## Returns

`Promise`\<`SubmittableExtrinsic`\>

A DID authorized extrinsic that, after signing with the payment account mentioned in the params, is ready for submission.

## Source

[did/src/Did.chain.ts:434](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.chain.ts#L434)
