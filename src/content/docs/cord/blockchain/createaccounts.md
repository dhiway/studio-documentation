---
title: Create Accounts
description: A guide to creating accounts on CORD network.
keywords:
  - create accounts
  - generate local accounts
  - add account to wallet
---

You generate your secret keys for running nodes in the network. It's important to remember that each participant in the blockchain network is responsible for generating unique keys. We need to create at least two accounts before starting the node.

- `Account 1 - for authoring transactions`
- `Account 2 - for running a node`

There are several ways you can generate keys. We will be using the `cord` command-line options to generate random accounts locally.

## Generating Local Accounts

Open a terminal and change to the cord directory.

```bash
./target/release/cord key generate -n cord --words 24 --scheme Sr25519
```

The command generates keys and displays output similar to the following:

```jsx
Secret phrase: life bachelor card luggage where believe awful tongue retreat planet trip soul fork kiss announce virtual client pact tomato try auto trial rare upper
  Network ID:        cord
  Secret seed:       0x97338113516f0553195ebcafd0bfc13c985339546a6bd030752ab322d21cfd44
  Public key (hex):  0x56d99259e2ece1ed8d6d06f802c2a5a5252cd7ad78e71537ad34897a3847237a
  Account ID:        0x56d99259e2ece1ed8d6d06f802c2a5a5252cd7ad78e71537ad34897a3847237a
  Public key (SS58): 3vo1FHxrrEBmnRVvoHpabfhos1MxBgyzyrjqzAsgnMCEEQQN
  SS58 Address:      3vo1FHxrrEBmnRVvoHpabfhos1MxBgyzyrjqzAsgnMCEEQQN
```

Run the command again to generate the second account. Keep this secret phrase **carefully**, it will be used **several** times later.

## Add Accounts to wallet

Install the Polkadot extension. It is available for both [Google Chrome](https://chrome.google.com/webstore/detail/polkadot%7Bjs%7D-extension/mopnmbcafieddcagagdcbnhejhlodfdd) (and Chromium-based browsers like Brave) and [Firefox](https://addons.mozilla.org/en-US/firefox/addon/polkadot-js-extension/).

After installing the extension, you should see the orange and white Polkadot extension logo in your browser's menu bar. If you don't, click on the little puzzle icon to pin it. Then click it to open the extension:

![polkadot extension create account](../../../../assets/CreateAccounts/add-account.png)

Click the big plus button, or select `Import account from pre-existing seed` from the small plus icon in the top right.

![import account memonic](../../../../assets/CreateAccounts/import-account-key.png)

![import account setup](../../../../assets/CreateAccounts/import-account-setup.png)

:::caution
The wallet password isn't stored anywhere and we can't recover it for you. It is only used to encrypt your account locally on your computer.
:::

After adding the account to the wallet, it’s a good practice to have it export the account and keep it safe. The exported account details can be used to import the same account if you switch browsers or reinstall the wallet extension.

.

![customise account](../../../../assets/CreateAccounts/account-management.png)

You are all set! Refresh the [Accounts](https://apps.cord.network/#/accounts) page on the CORD apps UI, and you should see your accounts.

:::note[Todo]
Add CORD to the list of available wallet networks
:::

After adding the accounts, raise a request via Discord to whitelist your accounts and add credits to the account.
