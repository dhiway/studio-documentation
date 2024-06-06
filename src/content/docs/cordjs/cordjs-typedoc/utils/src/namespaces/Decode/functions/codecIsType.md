---
editUrl: false
next: true
prev: true
title: "codecIsType"
---

> **codecIsType**(`codec`, `types`): `boolean`

Checks nested codec types against a type description string. Uses `codec.toRawType()` internally.

## Parameters

• **codec**: `Codec`

The codec to type check.

• **types**

An array of strings denoting types to check against.

## Returns

`boolean`

Whether the codec type is any of the allowed `types`.

## Source

[utils/src/Decode.ts:19](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Decode.ts#L19)
