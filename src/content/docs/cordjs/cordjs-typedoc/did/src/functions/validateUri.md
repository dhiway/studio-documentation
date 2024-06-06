---
editUrl: false
next: true
prev: true
title: "validateUri"
---

> **validateUri**(`input`, `expectType`?): `void`

Checks that a string (or other input) is a valid CORD DID uri with or without a URI fragment.
Throws otherwise.

## Parameters

• **input**: `unknown`

Arbitrary input.

• **expectType?**: `"Did"` \| `"ResourceUri"`

`ResourceUri` if the URI is expected to have a fragment (following '#'), `Did` if it is expected not to have one. Default allows both.

## Returns

`void`

## Source

[did/src/Did.utils.ts:89](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.utils.ts#L89)
