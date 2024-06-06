---
editUrl: false
next: true
prev: true
title: "getService"
---

> **getService**(`did`, `id`): [`DidServiceEndpoint`](/cordjs/cordjs-typedoc/types/src/type-aliases/didserviceendpoint/) \| `undefined`

Returns a service endpoint with a given id, if associated with this DID.

## Parameters

• **did**: `Pick`\<`DidDocument`, `"service"`\>

The DID data.

• **id**: \`#$\{string\}\`

Endpoint id (not the full endpoint uri).

## Returns

[`DidServiceEndpoint`](/cordjs/cordjs-typedoc/types/src/type-aliases/didserviceendpoint/) \| `undefined`

The respective endpoint data or undefined.

## Source

[did/src/DidDetails/DidDetails.ts:45](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/DidDetails/DidDetails.ts#L45)
