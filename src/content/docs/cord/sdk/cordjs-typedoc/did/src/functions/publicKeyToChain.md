---
editUrl: false
next: true
prev: true
title: "publicKeyToChain"
---

## publicKeyToChain(key)

> **publicKeyToChain**(`key`): `EncodedVerificationKey`

Transforms a DID public key record to an enum-type key-value pair required in many key-related extrinsics.

### Parameters

• **key**: [`NewDidVerificationKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/newdidverificationkey/)

Object describing data associated with a public key.

### Returns

`EncodedVerificationKey`

Data restructured to allow SCALE encoding by polkadot api.

### Source

[did/src/Did.chain.ts:278](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.chain.ts#L278)

## publicKeyToChain(key)

> **publicKeyToChain**(`key`): `EncodedEncryptionKey`

Transforms a DID public key record to an enum-type key-value pair required in many key-related extrinsics.

### Parameters

• **key**: [`NewDidEncryptionKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/newdidencryptionkey/)

Object describing data associated with a public key.

### Returns

`EncodedEncryptionKey`

Data restructured to allow SCALE encoding by polkadot api.

### Source

[did/src/Did.chain.ts:281](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.chain.ts#L281)
