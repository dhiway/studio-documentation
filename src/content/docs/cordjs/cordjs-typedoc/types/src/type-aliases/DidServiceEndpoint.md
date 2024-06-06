---
editUrl: false
next: true
prev: true
title: "DidServiceEndpoint"
---

> **DidServiceEndpoint**: `object`

The SDK-specific details of a new DID service endpoint.

## Type declaration

### id

> **id**: [`UriFragment`](/cordjs/cordjs-typedoc/types/src/type-aliases/urifragment/)

Relative endpoint URI: `#` sign followed by fragment part of URI.

### serviceEndpoint

> **serviceEndpoint**: `string`[]

A list of URIs the endpoint exposes its services at.

### type

> **type**: `string`[]

A list of service types the endpoint exposes.

## Source

[types/src/DidDocument.ts:120](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/types/src/DidDocument.ts#L120)
