---
editUrl: false
next: true
prev: true
title: "unset"
---

> **unset**\<`K`\>(`key`): `void`

Resets a configuration option to its default value.

## Type parameters

• **K** *extends* `string` \| `number`

## Parameters

• **key**: `K`

The key of the configuration option to reset.

## Returns

`void`

## Remarks

If the default value is not defined, the configuration option is removed.

## Example

```typescript
// Reset a custom configuration option
unset('customConfig');
```

## Source

[config/src/Service.ts:100](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/config/src/Service.ts#L100)
