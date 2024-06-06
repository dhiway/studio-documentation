---
editUrl: false
next: true
prev: true
title: "resolveCompliant"
---

> **resolveCompliant**(`did`): `Promise`\<[`ConformingDidResolutionResult`](/cordjs/cordjs-typedoc/types/src/interfaces/conformingdidresolutionresult/)\>

Implementation of `resolve` compliant with W3C DID specifications (https://www.w3.org/TR/did-core/#did-resolution).
As opposed to `resolve`, which takes a more pragmatic approach, the `didDocument` property contains a fully compliant DID document abstract data model.
Additionally, this function returns an id-only DID document in the case where a DID has been deleted or upgraded.
If a DID is invalid or has not been registered, this is indicated by the `error` property on the `didResolutionMetadata`.

## Parameters

• **did**: \`did:cord:3$\{string\}\`

The DID to resolve.

## Returns

`Promise`\<[`ConformingDidResolutionResult`](/cordjs/cordjs-typedoc/types/src/interfaces/conformingdidresolutionresult/)\>

An object with the properties `didDocument` (a spec-conforming DID document or `undefined`), `didDocumentMetadata` (equivalent to `metadata` returned by [[resolve]]), as well as `didResolutionMetadata` (indicating an `error` if any).

## Source

[did/src/DidResolver/DidResolver.ts:98](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidResolver/DidResolver.ts#L98)
