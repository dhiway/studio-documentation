---
editUrl: false
next: true
prev: true
title: "EncryptResponseData"
---

Base interface for responses to encryption requests.

## Properties

### data

> **data**: `Uint8Array`

Result of the encryption.

#### Source

[types/src/CryptoCallbacks.ts:85](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L85)

***

### keyUri

> **keyUri**: \`did:cord:3$\{string\}#$\{string\}\`

The did key uri used for the encryption.

#### Source

[types/src/CryptoCallbacks.ts:93](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L93)

***

### nonce

> **nonce**: `Uint8Array`

A random nonce generated in the encryption process.

#### Source

[types/src/CryptoCallbacks.ts:89](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L89)
