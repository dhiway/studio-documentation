---
editUrl: false
next: true
prev: true
title: "ConformingDidDocument"
---

> **ConformingDidDocument**: `object`

A DID Document according to the [W3C DID Core specification](https://www.w3.org/TR/did-core/).

## Type declaration

### alsoKnownAs?

> `optional` **alsoKnownAs**: `string`

### assertionMethod?

> `optional` **assertionMethod**: [[`ConformingDidKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/conformingdidkey/)\[`"id"`\]]

### authentication

> **authentication**: [[`ConformingDidKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/conformingdidkey/)\[`"id"`\]]

### capabilityDelegation?

> `optional` **capabilityDelegation**: [[`ConformingDidKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/conformingdidkey/)\[`"id"`\]]

### id

> **id**: [`DidUri`](/cordjs/cordjs-typedoc/types/src/type-aliases/diduri/)

### keyAgreement?

> `optional` **keyAgreement**: [[`ConformingDidKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/conformingdidkey/)\[`"id"`\]]

### service?

> `optional` **service**: [`ConformingDidServiceEndpoint`](/cordjs/cordjs-typedoc/types/src/type-aliases/conformingdidserviceendpoint/)[]

### verificationMethod

> **verificationMethod**: [`ConformingDidKey`](/cordjs/cordjs-typedoc/types/src/type-aliases/conformingdidkey/)[]

## Source

[types/src/DidDocumentExporter.ts:69](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/DidDocumentExporter.ts#L69)
