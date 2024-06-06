---
editUrl: false
next: true
prev: true
title: "get"
---

> **get**\<`K`\>(`configOpt`): `configOpts`\[`K`\]

Retrieves the value of a specified configuration option.

## Type parameters

• **K** *extends* `string` \| `number`

## Parameters

• **configOpt**: `K`

The key of the configuration option to retrieve.

## Returns

`configOpts`\[`K`\]

The value of the configuration option.

## Remarks

Throws an error if the requested configuration option is not set.

## Example

```typescript
// Retrieve the current API instance
const apiInstance = get('api');
```

## Throws

| Generic not configured error.

## Source

[config/src/Service.ts:55](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/config/src/Service.ts#L55)
