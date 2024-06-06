---
editUrl: false
next: true
prev: true
title: "makeSubscriptionPromiseMulti"
---

> **makeSubscriptionPromiseMulti**\<`SubscriptionType`\>(`args`): `object`

A wrapper around [[makeSubscriptionPromise]] that helps to build multiple promises which listen to the same subscription.

## Type parameters

• **SubscriptionType**

## Parameters

• **args**: `Array`\<[`TerminationOptions`](/cordjs/cordjs-typedoc/types/src/namespaces/subscriptionpromise/interfaces/terminationoptions/)\<`SubscriptionType`\>\>

An array of objects each of which provides the arguments for creation of one promise.

## Returns

`object`

An object containing both a subscription callback
and an array of promises which resolve or reject depending on the values pushed to the callback.

### promises

> **promises**: `Array`\<`Promise`\<`SubscriptionType`\>\>

### subscription()

> **subscription**: (`value`) => `void`

#### Parameters

• **value**: `SubscriptionType`

#### Returns

`void`

## Source

[network/src/chain/SubscriptionPromise.ts:61](https://github.com/dhiway/cord.js/blob/0c6a18ed0ff56ba6fcd0be9872f13dadc3d09190/packages/network/src/chain/SubscriptionPromise.ts#L61)
