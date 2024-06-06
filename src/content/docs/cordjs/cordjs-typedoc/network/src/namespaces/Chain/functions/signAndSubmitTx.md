---
editUrl: false
next: true
prev: true
title: "signAndSubmitTx"
---

> **signAndSubmitTx**(`tx`, `signer`, `opts`): `Promise`\<`ISubmittableResult`\>

Signs and submits the SubmittableExtrinsic with optional resolution and rejection criteria.

## Parameters

• **tx**: `SubmittableExtrinsic`

The generated unsigned SubmittableExtrinsic to submit.

• **signer**: `KeyringPair`

The [[CordKeyringPair]] used to sign the tx.

• **opts**: `any`= `{}`

Optional parameters including nonce and subscription options.

## Returns

`Promise`\<`ISubmittableResult`\>

Promise result of executing the extrinsic, of type ISubmittableResult.

## Source

[network/src/chain/Chain.ts:230](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/network/src/chain/Chain.ts#L230)
