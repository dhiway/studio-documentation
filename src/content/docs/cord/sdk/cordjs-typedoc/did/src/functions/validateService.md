---
editUrl: false
next: true
prev: true
title: "validateService"
---

> **validateService**(`endpoint`): `void`

Performs sanity checks on service endpoint data, making sure that the following conditions are met:
  - The `id` property is a string containing a valid URI fragment according to RFC#3986, not a complete DID URI.
  - If the `uris` property contains one or more strings, they must be valid URIs according to RFC#3986.

## Parameters

• **endpoint**: [`DidServiceEndpoint`](/cordjs/cordjs-typedoc/types/src/type-aliases/didserviceendpoint/)

A service endpoint object to check.

## Returns

`void`

## Source

[did/src/Did.chain.ts:212](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.chain.ts#L212)
