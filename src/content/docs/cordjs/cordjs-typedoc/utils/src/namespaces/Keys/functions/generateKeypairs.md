---
editUrl: false
next: true
prev: true
title: "generateKeypairs"
---

> **generateKeypairs**(`mnemonic`, `keytype`?): `ICordKeyPair`

This function takes a mnemonic, creates an account from the mnemonic, and then derives four keypairs from
the account

## Parameters

• **mnemonic**: `string`

A string of words that can be used to recover the keypairs.

• **keytype?**: `string`

type of key to generate, supports 'ed25519' (default) and 'sr25519' for now

## Returns

`ICordKeyPair`

An object with 4 keyring pairs.

## Source

[utils/src/Keys.ts:38](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/utils/src/Keys.ts#L38)
