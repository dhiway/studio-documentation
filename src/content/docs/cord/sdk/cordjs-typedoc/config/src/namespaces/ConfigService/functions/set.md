---
editUrl: false
next: true
prev: true
title: "set"
---

> **set**\<`K`\>(`opts`): `void`

Sets one or more configuration options.

## Type parameters

• **K** *extends* `Partial`\<`configOpts`\>

## Parameters

• **opts**: `K`

An object containing key-value pairs of configuration options.

## Returns

`void`

## Remarks

This method allows setting multiple configuration options at once. It also updates the log level if provided.

## Example

```typescript
// Set multiple configuration options
set({ customConfig: 'myValue' });
```

## Source

[config/src/Service.ts:82](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/config/src/Service.ts#L82)
