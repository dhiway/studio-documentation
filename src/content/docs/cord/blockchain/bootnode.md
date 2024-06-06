---
title: Setup a Bootnode on CORD
description: Guide to setup a Bootnode on CORD network.
keywords:
  - CORD
---

:::note
When you first start a node, it has to find a way to find other nodes in the network. For that purpose, you need "bootnodes". After the first bootnode is found, it can use that node’s connections to continue expanding and play its role in the network, like participating as a validator.
:::
## Using Docker for Boot Node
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
5. Run CORD using the following command. **name-you-see-in-telemetry** should be changed to name of your choice before running the command
```bash
sudo docker run --detach --restart unless-stopped -v /cord:/cord --name cord --network host dhiway/cord:develop --name name-you-see-in-telemetry --base-path /cord/ --chain /cord/confidex-alpha.json --node-key-file /cord/node.key --port 30333 --rpc-port 9933 --prometheus-port 9615 --rpc-methods=Safe --rpc-cors all --state-pruning 100 --blocks-pruning 100 --prometheus-external
```
:::tip
Make sure in the above docker command you have mentioned the name of your <u>node.key</u> file present in cord directory.
:::

:::caution
Please ensure that you copy the key of **Local node identity** from the output in a secure location.<br>
Example of the output :
```
2023-08-01 20:43:29 Dhiway CORD    
2023-08-01 20:43:29 ❤️  by Dhiway Networks <info@dhiway.com>, 2019-2023    
2023-08-01 20:43:29 📋 Chain specification:     
2023-08-01 20:43:29 🏷  Node name:     
2023-08-01 20:43:29 👤 Role: FULL    
2023-08-01 20:43:29 💾 Database:    
2023-08-01 20:43:29 ⛓  Native runtime:     
2023-08-01 20:43:41 🏷  Local node identity is:12D3KooWChnkCjCT9KQ4B1QbBpXTV1  
2023-08-01 20:43:41 💻 Operating system: linux    
2023-08-01 20:43:41 💻 CPU architecture: x86_64    
2023-08-01 20:43:41 💻 Target environment: gnu    
2023-08-01 20:43:41 💻 CPU: Intel(R) Xeon(R) CPU @ 2.20GHz    
2023-08-01 20:43:41 💻 CPU cores: 1    
2023-08-01 20:43:41 💻 Memory: 965MB    
2023-08-01 20:43:41 💻 Kernel: 5.19.0-1025-gcp    
2023-08-01 20:43:41 💻 Linux distribution: Distroless    
2023-08-01 20:43:41 💻 Virtual machine: yes    
2023-08-01 20:43:41 📦 Highest known block at #0
```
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
