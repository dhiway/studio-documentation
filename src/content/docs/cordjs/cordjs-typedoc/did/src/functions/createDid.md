---
editUrl: false
next: true
prev: true
title: "createDid"
---

> **createDid**(`submitterAccount`, `theMnemonic`?, `didServiceEndpoint`?): `Promise`\<`object`\>

It creates a DID on chain, and returns the mnemonic and DID document

## Parameters

• **submitterAccount**: `CordKeyringPair`

The account that will be used to pay for the transaction.

• **theMnemonic?**: `string`

• **didServiceEndpoint?**

The service endponits

## Returns

`Promise`\<`object`\>

The mnemonic and the DID document.

### document

> **document**: `DidDocument`

### mnemonic

> **mnemonic**: `string`

## Source

[did/src/Did.chain.ts:516](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.chain.ts#L516)
