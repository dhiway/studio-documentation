---
title: Setup a Full node on CORD
description: Guide to setup a Full node on CORD network.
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

2. The following command creates a directory called "cord" in the root directory, gives ownership of the directory to the user who executed the command, and grants rwx access on that directory.
```bash
sudo mkdir /cord && sudo chown $USER /cord && sudo chmod 777 /cord
```
:::tip
Make sure **cord** directory have **rwx** (read,write,execute) permissions.
:::
3. Generate node key and store it in `cord` directory
```bash
cd /cord && docker run -i -v $(pwd):/cord dhiway/cord:develop key generate-node-key --file /cord/node.key
```
:::caution
This above command gives the output of public information of nodeKey, in a format similar to 12D3KooWMzmZ2g7LBPQuTBsb2HVTszsAToSzXuJJNQzHvbPKWbnq. This also needs to be stored securely. Additionally, please be aware that 'generate-node-key' generates a new random key with each invocation.
:::
:::note
In a ledger, each process is not just identified by 'IP', but with a specific node-key too, so IP address can change for the given process over time, but node-key is considered as the exact process w.r.to ledger. 
:::

4. Download the chain specification into cord directory
```bash
#for linux:
cd /cord && wget -c https://raw.githubusercontent.com/dhiway/confidex/main/confidex-alpha.json

#for mac: 
cd /cord && curl -O https://raw.githubusercontent.com/dhiway/confidex/main/confidex-alpha.json
```

5. Run CORD using the following command. **name-you-see-in-telemetry** should be changed to name of your choice before running the command.
```bash
sudo docker run --detach --restart unless-stopped -v /cord:/cord --name cord --network host dhiway/cord:dev_9 --name name-you-see-in-telemetry --base-path /cord/ --chain /cord/confidex-alpha.json --node-key-file /cord/node.key --port 30333 --rpc-port 9933 --prometheus-port 9615 --rpc-methods=Safe --rpc-cors all --state-pruning 100 --blocks-pruning 100 --prometheus-external
```
:::tip
Make sure in the above docker command you have mentioned the name of your <u>node.key</u> file present in cord directory.
:::

6. If the CORD is up and running, run the following command by replacing `secret seed` with the secret you generated during the account creation 

```bash
sudo docker run -v /cord:/cord --rm dhiway/cord:develop \
  key generate-session-keys \
  --chain=/cord/confidex-alpha.json \
  --suri "secret seed" \
  -d /cord/

```
:::caution
Please ensure that you save a copy of this output in a secure location.

Example Output :
```bash
grandpa: 5CCp44U6w7BGXKCt1EY2PdfEFho2Y8qWLyXsd9KuqmahV
babe: 5EnkejRbLk2EJQf3aUBEteDwcShu2dGDSAz4z83xQJfZ
im_online: 5EnkejRbk2EEJQfaUBEwnteDwcShudGDS9Az4z83xQJfZ
authority_discovery: 5EnkejRbLkEEJQf3aUBEwnteDwchudGDS9Az4z83xQJfZ
Session Keys: 0x062ed27ca074ed7075095f89d9649171eeceeacd88a9df63590df0a9dc783c3788a2e14774d0f0bccc4afb0bc43d1813de894001d6ff5c3423b90ef9e6c55b78a2e14774d0f0bccc4afb0bc43d1813de894001d6ff5c83423b90ef9e6c55b788a2e14774df0bccc4afb0bc43d1813de894001d6ff5c83423b90ef9e6c55b
```
:::
7. Check logs 

```bash
sudo docker logs container-id
```

To verify that your node is live and synchronized, head to <u>https://telemetry.cord.network</u> and find your node. Note that this will show all nodes on the CORD network, which is why it is important to select a unique name!
