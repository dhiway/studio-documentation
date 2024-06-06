---
editUrl: false
next: true
prev: true
title: "getMaxBatchable"
---

> **getMaxBatchable**(`tx`): `Promise`\<`number`\>

Calculates the maximum number of the same extrinsics that can be batched into a block.

## Parameters

• **tx**: `SubmittableExtrinsic`

The extrinsic to be checked.

## Returns

`Promise`\<`number`\>

A promise that resolves to the maximum number of the same extrinsics that can be batched.

## Source

[network/src/chain/Chain.ts:120](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/network/src/chain/Chain.ts#L120)
