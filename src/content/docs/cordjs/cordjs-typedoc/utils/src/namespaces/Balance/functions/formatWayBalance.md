---
editUrl: false
next: true
prev: true
title: "formatWayBalance"
---

> **formatWayBalance**(`amount`, `additionalOptions`?): `string`

Uses the polkadot.js balance formatter, to convert given BN to a human readable prefixed number.

## Parameters

• **amount**: `Exclude`\<`AnyNumber`, `Uint8Array`\>

BN to format.

• **additionalOptions?**: `BalanceOptions`

Optional formatting settings, these are defaulted to CORD specific settings.

## Returns

`string`

String representation of the given BN with prefix and unit ('WAY' as default).

## Source

[utils/src/Balance.ts:37](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Balance.ts#L37)
