---
editUrl: false
next: true
prev: true
title: "SignRequestData"
---

Base interface for all signing requests.

## Properties

### data

> **data**: `Uint8Array`

Data to be signed.

#### Source

[types/src/CryptoCallbacks.ts:15](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L15)

***

### did

> **did**: \`did:cord:3$\{string\}\`

The DID to be used for signing.

#### Source

[types/src/CryptoCallbacks.ts:25](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L25)

***

### keyRelationship

> **keyRelationship**: `Extract`\<`any`, `"authentication"` \| `"capabilityDelegation"` \| `"assertionMethod"`\>

The did key relationship to be used.

#### Source

[types/src/CryptoCallbacks.ts:20](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L20)
