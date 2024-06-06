---
editUrl: false
next: true
prev: true
title: "SignResponseData"
---

Base interface for responses to signing requests.

## Properties

### keyType

> **keyType**: `any`

The did key type used for signing.

#### Source

[types/src/CryptoCallbacks.ts:43](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L43)

***

### keyUri

> **keyUri**: \`did:cord:3$\{string\}#$\{string\}\`

The did key uri used for signing.

#### Source

[types/src/CryptoCallbacks.ts:39](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L39)

***

### signature

> **signature**: `Uint8Array`

Result of the signing.

#### Source

[types/src/CryptoCallbacks.ts:35](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/CryptoCallbacks.ts#L35)
