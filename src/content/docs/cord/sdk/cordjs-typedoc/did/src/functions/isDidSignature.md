---
editUrl: false
next: true
prev: true
title: "isDidSignature"
---

> **isDidSignature**(`input`): `input is DidSignature`

Type guard assuring that the input is a valid DidSignature object, consisting of a signature as hex and the uri of the signing key.
Does not cryptographically verify the signature itself!

## Parameters

• **input**: `unknown`

Arbitrary input.

## Returns

`input is DidSignature`

True if validation of form has passed.

## Source

[did/src/Did.signature.ts:86](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.signature.ts#L86)
