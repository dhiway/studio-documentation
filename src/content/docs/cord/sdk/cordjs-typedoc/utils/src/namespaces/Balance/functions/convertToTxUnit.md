---
editUrl: false
next: true
prev: true
title: "convertToTxUnit"
---

> **convertToTxUnit**(`balance`, `power`): `BN`

Converts balance from WAY denomination to base unit.

## Parameters

• **balance**: `BN`

Balance in WAY denomination.

• **power**: `number`

Allows modifying conversion. Set to 0 for conversion to base unit, set to <0 for various larger denominations. -12 is WAY denomination.

## Returns

`BN`

Converted (redenominated) balance.

## Source

[utils/src/Balance.ts:57](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Balance.ts#L57)
