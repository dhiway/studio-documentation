---
editUrl: false
next: true
prev: true
title: "toPicoWay"
---

> **toPicoWay**(`input`, `unit`): `BN`

Converts the given [[BalanceNumber]] to the pico WAY equivalent.

## Parameters

• **input**: `Exclude`\<`AnyNumber`, `Uint8Array`\>

[[BalanceNumber]] to convert.

• **unit**: `MetricPrefix`= `'WAY'`

Metric prefix of the given [[BalanceNumber]].

## Returns

`BN`

Exact BN representation in picoWay, to use in transactions and calculations.

## Throws

Unknown metricPrefix, or if the input has too many decimal places for it's unit.

## Source

[utils/src/Balance.ts:97](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Balance.ts#L97)
