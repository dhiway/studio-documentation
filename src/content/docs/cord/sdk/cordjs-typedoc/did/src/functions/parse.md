---
editUrl: false
next: true
prev: true
title: "parse"
---

> **parse**(`didUri`): `IDidParsingResult`

Parses a CORD DID uri and returns the information contained within in a structured form.

## Parameters

• **didUri**: \`did:cord:3$\{string\}\` \| \`did:cord:3$\{string\}#$\{string\}\`

A CORD DID uri as a string.

## Returns

`IDidParsingResult`

Object containing information extracted from the DID uri.

## Source

[did/src/Did.utils.ts:39](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/did/src/Did.utils.ts#L39)
