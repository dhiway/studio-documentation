---
editUrl: false
next: true
prev: true
title: "balanceNumberToString"
---

> **balanceNumberToString**(`input`): `string`

Safely converts the given [[BalanceNumber]] to a string, using the supplied methods,
or it given a string checks for valid number representation.

## Parameters

• **input**: `Exclude`\<`AnyNumber`, `Uint8Array`\>

[[BalanceNumber]] to convert.

## Returns

`string`

String representation of the given [[BalanceNumber]].

## Throws

On invalid number representation if given a string.

## Throws

On malformed input.

## Source

[utils/src/Balance.ts:72](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Balance.ts#L72)
