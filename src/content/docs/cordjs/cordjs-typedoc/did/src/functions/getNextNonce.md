---
editUrl: false
next: true
prev: true
title: "getNextNonce"
---

> **getNextNonce**(`did`): `Promise`\<`BN`\>

Returns the next nonce to use to sign a DID operation.
Normally, this function should not be called directly by SDK users. Nevertheless, in advanced cases where there might be race conditions, this function can be used as the basis on which to build parallel operation queues.

## Parameters

• **did**: \`did:cord:3$\{string\}\`

The DID data.

## Returns

`Promise`\<`BN`\>

The next valid nonce, i.e., the nonce currently stored on the blockchain + 1, wrapping around the max value when reached.

## Source

[did/src/DidDetails/FullDidDetails.ts:98](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidDetails/FullDidDetails.ts#L98)
