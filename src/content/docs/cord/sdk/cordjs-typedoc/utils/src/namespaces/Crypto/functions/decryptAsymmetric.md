---
editUrl: false
next: true
prev: true
title: "decryptAsymmetric"
---

> **decryptAsymmetric**(`data`, `publicKeyB`, `secretKeyA`): `Uint8Array` \| `false`

Wrapper around nacl.box.open. Authenticated decryption of an encrypted message.

## Parameters

• **data**: `EncryptedAsymmetric` \| `EncryptedAsymmetricString`

Object containing encrypted message and nonce used for encryption.

• **publicKeyB**: `any`

Public key of the sender. Necessary to authenticate the message during decryption.

• **secretKeyA**: `any`

Private key of the recipient. Required for decryption.

## Returns

`Uint8Array` \| `false`

Decrypted message or false if decryption is unsuccessful.

## Source

[utils/src/Crypto.ts:250](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Crypto.ts#L250)
