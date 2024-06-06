---
editUrl: false
next: true
prev: true
title: "submitSignedTx"
---

> **submitSignedTx**(`tx`, `opts`): `Promise`\<`ISubmittableResult`\>

Submits a signed SubmittableExtrinsic and attaches a callback to monitor the inclusion status of the transaction
and possible errors in the execution of extrinsics. Returns a promise to that end which by default resolves upon
finalization or rejects if any errors occur during submission or execution of extrinsics. This behavior can be adjusted via optional parameters or via the [[ConfigService]].

Transaction fees will apply whenever a transaction fee makes it into a block, even if extrinsics fail to execute correctly!

## Parameters

• **tx**: `SubmittableExtrinsic`

The SubmittableExtrinsic to be submitted. Most transactions need to be signed, this must be done beforehand.

• **opts**: `Partial`\<`Options`\>= `{}`

Allows overwriting criteria for resolving/rejecting the transaction result subscription promise. These options take precedent over configuration via the ConfigService.

## Returns

`Promise`\<`ISubmittableResult`\>

A promise which can be used to track transaction status.
If resolved, this promise returns ISubmittableResult that has led to its resolution.

## Source

[network/src/chain/Chain.ts:168](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/network/src/chain/Chain.ts#L168)
