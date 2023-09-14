---
title: Setup a Full node on cord
description: Guide to setup a Full node on cord network.
keywords:
  - CORD
---

If you're building dApps or products on a Substrate-based chain like CORD or a custom Substrate implementation, you want the ability to run a node-as-a-back-end. This guide will show you how to connect to CORD network, but the same process applies to any other Substrate-based chain. First, let's clarify the term full node.

A full node prunes historical states: all finalized blocks' states older than a configurable number except the genesis block's state. This is 256 blocks from the last finalized one by default. A pruned node this way requires much less space than an archive node. A full node could eventually rebuild every block's state without additional information and become an archive node. Full nodes allow you to read the current state of the chain and to submit and validate extrinsics directly on the network without relying on a centralized infrastructure provider.


## Using Docker for Full Node
> **Docker Info** <br/>
>💡 **Install Docker**<br></br>_Follow the official Docker installation guide <a href="https://docs.docker.com/engine/install/ubuntu/">**here**</a> to set up Docker on your machine._
>
>📌  **Post-installation steps for Docker**<br></br>_post-installation procedures <a href="https://docs.docker.com/engine/install/linux-postinstall/">**here**</a> shows you how to configure your host machine to work better with Docker._
   
1. Update and Upgrade packages

```bash
sudo apt update -y && sudo apt upgrade -y
```

2. Now, pull CORD image from dockerhub

```bash
sudo docker pull dhiway/cord:develop 
```

 3.  make an empt folder named `data` in home directory

```bash
sudo mkdir /data
```
:::tip
Make sure **data** directory have **rwx** (read,write,execute) permissions.
```bash
sudo chmod 777 /data
```
:::

4.  Change the ownership of **data** directory

```bash
sudo chown $USER /data
```

5. Generate Node key and store in `data` directory

```bash
sudo docker run -v /data:/data --rm dhiway/cord:develop key generate-node-key --file /data/node.key
```

6. Run Cord (Here **name-you-see-in-telemetry** should be changed to name of your choice)

```bash
sudo docker run --detach --restart unless-stopped -v /data:/data --name cord dhiway/cord:develop --name name-you-see-in-telemetry --base-path /data/ --chain spark --node-key-file /data/node.key --port 30333 --rpc-port 9933 --prometheus-port 9615 --rpc-methods=Safe --rpc-cors all --no-hardware-benchmarks --state-pruning 100 --blocks-pruning 100 --offchain-worker never --prometheus-external --bootnodes /ip4/34.131.118.251/tcp/30333/ws/p2p/12D3KooWRsz18nHnHFxAjkGiCE6auBG5Y8LCgi2MmPTWUnvVYwxe /ip4/34.131.157.249/tcp/30333/ws/p2p/12D3KooWKMvTXGEWLWFVKJg3GFibapB9dmN91pmxdEwRpMvJ7jja /ip4/34.100.197.57/tcp/30333/ws/p2p/12D3KooWSv1Cxpa93CbGJPZsSbEbn9BAHvfkL9DyjgXAMGHcUHZ8 /ip4/3.110.84.73/tcp/30333/ws/p2p/12D3KooWFU4gULeaMrozyMkSGxcznAZkAE8hepR599dqu4FtdV3n /ip4/3.10.152.95/tcp/30333/ws/p2p/12D3KooWMFPEko1xnt7JejxvCJuUuL8XDTDP4eK9Z7EJBNZ2zybZ /ip4/54.179.181.160/tcp/30333/p2p/12D3KooWPazZbcEjmGWppt3apEYFP4c2iHyKbjhQM31GQkUj87ey
```

7. Check logs 
```bash
sudo docker logs container-id
```