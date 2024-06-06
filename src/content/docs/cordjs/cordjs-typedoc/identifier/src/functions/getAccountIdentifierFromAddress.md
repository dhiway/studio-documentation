---
editUrl: false
next: true
prev: true
title: "getAccountIdentifierFromAddress"
---

> **getAccountIdentifierFromAddress**(`address`): `string`

Creates an account identifier from a given account address.

## Parameters

• **address**: `string`

The account address used to derive the identifier.

## Returns

`string`

The account identifier, which is the address prefixed with a standard identifier prefix.

## Remarks

This function takes an account address and appends a predefined prefix (if not already present)
to generate a standardized account identifier. It ensures that all account identifiers
have a consistent format.

## Example

```typescript
const accountAddress = '0x1234...';
const identifier = getAccountIdentifierFromAddress(accountAddress);
console.log('Account Identifier:', identifier);
```

## Source

[identifier/src/Identifier.ts:550](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/identifier/src/Identifier.ts#L550)
