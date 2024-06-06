---
editUrl: false
next: true
prev: true
title: "encryptAsymmetricAsStr"
---

> **encryptAsymmetricAsStr**(`message`, `publicKeyA`, `secretKeyB`): `EncryptedAsymmetricString`

Wrapper around nacl.box. Authenticated encryption of a message for a recipient's public key.

## Parameters

• **message**: `any`

String or byte array to be encrypted.

• **publicKeyA**: `any`

Public key of the recipient. The owner will be able to decrypt the message.

• **secretKeyB**: `any`

Private key of the sender. Necessary to authenticate the message during decryption.

## Returns

`EncryptedAsymmetricString`

Encrypted message and nonce used for encryption as hex strings.

## Source

[utils/src/Crypto.ts:231](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Crypto.ts#L231)
