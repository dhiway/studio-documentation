---
editUrl: false
next: true
prev: true
title: "extrinsicSuccessful"
---

> **extrinsicSuccessful**(`extrinsicResult`): `boolean`

Checks if there is `SystemEvent.ExtrinsicSuccess` in the list of
transaction events within the given `extrinsicResult`.

## Parameters

• **extrinsicResult**: `ISubmittableResult`

The result of a submission.

## Returns

`boolean`

Whether the extrinsic submission succeeded.

## Source

[network/src/errorhandling/ErrorHandler.ts:34](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/network/src/errorhandling/ErrorHandler.ts#L34)
