---
editUrl: false
next: true
prev: true
title: "isSet"
---

> **isSet**\<`K`\>(`key`): `boolean`

Checks whether a specific configuration option is set.

## Type parameters

• **K** *extends* `string` \| `number`

## Parameters

• **key**: `K`

The key of the configuration option to check.

## Returns

`boolean`

`true` if the configuration option is set, otherwise `false`.

## Example

```typescript
// Verify if the 'api' configuration is set
if (isSet('api')) {
  console.log('API configuration is set.');
} else {
  console.log('API configuration is not set.');
}
```

## Source

[config/src/Service.ts:124](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/config/src/Service.ts#L124)
