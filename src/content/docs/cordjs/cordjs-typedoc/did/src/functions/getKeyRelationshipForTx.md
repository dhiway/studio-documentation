---
editUrl: false
next: true
prev: true
title: "getKeyRelationshipForTx"
---

> **getKeyRelationshipForTx**(`extrinsic`): [`VerificationKeyRelationship`](/cordjs/cordjs-typedoc/types/src/type-aliases/verificationkeyrelationship/) \| `undefined`

Detect the key relationship for a key which should be used to DID-authorize the provided extrinsic.

## Parameters

• **extrinsic**: `Extrinsic`

The unsigned extrinsic to inspect.

## Returns

[`VerificationKeyRelationship`](/cordjs/cordjs-typedoc/types/src/type-aliases/verificationkeyrelationship/) \| `undefined`

The key relationship.

## Source

[did/src/DidDetails/FullDidDetails.ts:74](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidDetails/FullDidDetails.ts#L74)
