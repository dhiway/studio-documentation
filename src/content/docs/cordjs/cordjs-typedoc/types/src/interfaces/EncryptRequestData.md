---
editUrl: false
next: true
prev: true
title: "EncryptRequestData"
---

Base interface for encryption requests.

## Properties

### data

> **data**: `Uint8Array`

Data to be encrypted.

#### Source

[types/src/CryptoCallbacks.ts:67](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L67)

***

### did

> **did**: \`did:cord:3$\{string\}\`

The DID to be used for encryption.

#### Source

[types/src/CryptoCallbacks.ts:75](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L75)

***

### peerPublicKey

> **peerPublicKey**: `Uint8Array`

The other party's public key to be used for x25519 Diffie-Hellman key agreement.

#### Source

[types/src/CryptoCallbacks.ts:71](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L71)
