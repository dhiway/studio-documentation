---
editUrl: false
next: true
prev: true
title: "prepareCreateSubSpaceExtrinsic"
---

> **prepareCreateSubSpaceExtrinsic**(`chainSpace`, `authorAccount`, `count`, `parent`, `creatorUri`, `signCallback`): `Promise`\<`SubmittableExtrinsic`\>

Prepares the creation of a sub-space extrinsic for later dispatch to the blockchain.

## Parameters

• **chainSpace**: `IChainSpace`

The ChainSpace object containing necessary information for creating the ChainSpace on the blockchain.

• **authorAccount**: `CordKeyringPair`

The blockchain account used for signing and submitting the transaction.

• **count**: `number`

The count of transactions permitted to be performed on the chain for the subspace.

• **parent**: \`space:cord:$\{string\}\`

The chainspace under which the sub-space will be created.

• **creatorUri**: \`did:cord:3$\{string\}\`

The DID URI of the creator, used to authorize the transaction.

• **signCallback**: [`SignExtrinsicCallback`](/cordjs/cordjs-typedoc/types/src/type-aliases/signextrinsiccallback/)

## Returns

`Promise`\<`SubmittableExtrinsic`\>

The prepared extrinsic ready for batch signing and submitting.

## Source

[chain-space/src/ChainSpace.chain.ts:300](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/chain-space/src/ChainSpace.chain.ts#L300)
