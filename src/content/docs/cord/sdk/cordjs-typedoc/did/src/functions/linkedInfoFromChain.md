---
editUrl: false
next: true
prev: true
title: "linkedInfoFromChain"
---

> **linkedInfoFromChain**(`encoded`): `DidInfo`

Decodes DID and DidName linked to the provided account.

## Parameters

• **encoded**: `Option`\<`RawDidLinkedInfo`\>

The data returned by `api.call.did.query()`, and `api.call.did.queryByDidName()`.

## Returns

`DidInfo`

The DID, and DidName.

## Source

[did/src/Did.rpc.ts:136](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.rpc.ts#L136)
