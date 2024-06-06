---
title: CORD transaction anchoring script
description: CORD demo scripts
---
:::note[Pre Requisites] 

* You are expected to have [`Docker`](https://www.docker.com/) available to run the demo script.
* Any web browser (which supports javascript) to check the transactions on the blockchain.

:::
## Run the demo using docker
* Run the demo using the below command 
```sh
docker run dhiway/cord-demo-scripts demo
```
:::tip[To check the transactions on blockchain]
* [Open the explorer on a browser](https://apps.cord.network/) -> Custom -> custom endpoint -> wss://sparknet.cord.network -> Save. 
:::

## What are the next steps?

* Understand the methods exposed from SDK by refering to `demo.ts` at [cord.js repository](https://github.com/dhiway/cord.js)

* You can refer our white paper for multiple usecases through https://cord.network

* To build on CORD chain, visit [cord project repo](https://github.com/dhiway/cord).
  - SDK development work is happening at [cord.js repository](https://github.com/dhiway/cord.js)
  - SUBQL (Substrate's GraphQL update, which can help in organizing events and extrinsics happening on CORD chain) - [Repository](https://github.com/dhiway/cord-subql)

* Reach out to CORD community by joining [Discord](https://discord.gg/V8AqufZu)
