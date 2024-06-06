---
editUrl: false
next: true
prev: true
title: "makeSubscriptionPromise"
---

> **makeSubscriptionPromise**\<`SubscriptionType`\>(`terminationOptions`): `object`

Helps to build a promise associated to a subscription callback through which updates can be pushed to the promise.
This promise is resolved with the value of the latest update when a resolution criterion is met.
It is rejected with a custom error/reason if a rejection criterion is met or on timeout (optional). Rejection takes precedent.

## Type parameters

• **SubscriptionType**

## Parameters

• **terminationOptions**: [`TerminationOptions`](/cordjs/cordjs-typedoc/types/src/namespaces/subscriptionpromise/interfaces/terminationoptions/)\<`SubscriptionType`\>

.

## Returns

`object`

An object containing both a subscription callback
and a promise which resolves or rejects depending on the values pushed to the callback.

### promise

> **promise**: `Promise`\<`SubscriptionType`\>

### subscription()

> **subscription**: (`value`) => `void`

#### Parameters

• **value**: `SubscriptionType`

#### Returns

`void`

## Source

[network/src/chain/SubscriptionPromise.ts:23](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/network/src/chain/SubscriptionPromise.ts#L23)
