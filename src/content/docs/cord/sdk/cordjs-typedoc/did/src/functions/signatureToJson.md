---
editUrl: false
next: true
prev: true
title: "signatureToJson"
---

> **signatureToJson**(`input`): [`DidSignature`](/cordjs/cordjs-typedoc/types/src/type-aliases/didsignature/)

Transforms the output of a [[SignCallback]] into the [[DidSignature]] format suitable for json-based data exchange.

## Parameters

• **input**: [`SignResponseData`](/cordjs/cordjs-typedoc/types/src/interfaces/signresponsedata/)

Signature data returned from the [[SignCallback]].

## Returns

[`DidSignature`](/cordjs/cordjs-typedoc/types/src/type-aliases/didsignature/)

A [[DidSignature]] object where signature is hex-encoded.

## Source

[did/src/Did.signature.ts:103](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.signature.ts#L103)
