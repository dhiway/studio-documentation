import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightTypeDoc, { typeDocSidebarGroup } from "starlight-typedoc";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      favicon: "/favicon.svg",
      logo: {
        alt: `Dhiway Docs`,
        replacesTitle: true,
        light: "./src/assets/logo-light.png",
        dark: "./src/assets/logo-dark.png",
      },
      customCss: ["./src/custom.css"],
      title: "MARK Studio Docs",
      editLink: {
        baseUrl: "https://github.com/dhiway/studio-documentation/tree/master/",
      },
      plugins: [
        // Generate the documentation.
        starlightTypeDoc({
          pagination: true,
          entryPoints: [
            "./cord.js/packages/types/src/index.ts",
            "./cord.js/packages/utils/src/index.ts",
            "./cord.js/packages/config/src/index.ts",
            "./cord.js/packages/network/src/index.ts",
            "./cord.js/packages/did/src/index.ts",
            "./cord.js/packages/statement/src/index.ts",
            "./cord.js/packages/identifier/src/index.ts",
            "./cord.js/packages/chain-space/src/index.ts",
            "./cord.js/packages/sdk/src/index.ts",
            "./cord.js/packages/schema/src/index.ts",
            "./cord.js/packages/network-score/src/index.ts",
          ],
          typeDoc: {
            skipErrorChecking: true,
          },
          // watch: false,
          sidebar: {
            label: "CORD.Js Sdk Methods",
            collapsed: true,
          },
          output: "cordjs/cordjs-typedoc",
          tsconfig: "./cord.js/tsconfig.docs.json",
        }),
      ],
      sidebar: [
        {
          label: "CORD",
          collapsed: true,
          badge: { text: "Hidden-badge", variant: "caution" },
          items: [
            {
              label: "Technology Overview",
              autogenerate: { directory: "cord/techOverview" },
              collapsed: true,
            },
            {
              label: "CORD BlockChain",
              items: [
                // Each item here is one entry in the navigation menu.
                {
                  label: "CORD overview",
                  link: "/cord/blockchain/overview/",
                },
                { label: "Build on CORD", link: "/cord/blockchain/build" },
                { label: "Demo scripts", link: "/cord/blockchain/demo" },
                {
                  label: "Create Accounts",
                  link: "/cord/blockchain/createaccounts",
                },
                {
                  label: "Setup a validator node",
                  link: "/cord/blockchain/validator",
                },
                {
                  label: "Setup a boot node",
                  link: "/cord/blockchain/bootnode",
                },
                {
                  label: "Setup a full node",
                  link: "/cord/blockchain/fullnode",
                },
                {
                  label: "Setup an archive node",
                  link: "/cord/blockchain/archivenode",
                },
                {
                  label: "Frequently asked questions",
                  link: "/cord/blockchain/faq",
                },
              ],
              collapsed: true,
            },
            {
              label: "CORD.Js",
              items: [
                { label: "Overview", link: "/cord/cordjs/overview" },
                { label: "Integrate CORD", link: "/cord/cordjs/integratecord" },
                typeDocSidebarGroup,
              ],
              collapsed: true,
            },
          ],
        },
        {
          label: "MARK Studio",
          badge: { text: "Hidden-badge", variant: "caution" },
          collapsed: true,
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "MARK Studio Overview", link: "/studio/overview/" },
            {
              label: "New to MARK Studio",
              collapsed: true,
              items: [
                {
                  label: "Signup and Activate",
                  link: "/studio/new-to-studio/signup-and-activate",
                },
                {
                  label: "How to Login",
                  link: "/studio/new-to-studio/how-to-login",
                },
                { label: "Dashboard", link: "/studio/new-to-studio/dashboard" },
                {
                  label: "Setting up Organisational Details",
                  link: "/studio/new-to-studio/organisation-details",
                },
                {
                  label: "Grant Team Access",
                  link: "/studio/new-to-studio/team-access",
                },
                {
                  label: "Get Tech Support",
                  link: "/studio/new-to-studio/tech-support",
                },
              ],
            },
            {
              label: "Everything About Space",
              collapsed: true,
              items: [
                {
                  label: "How to Create a Space",
                  link: "/studio/everything-about-space/how-to-create",
                },
                {
                  label: "How to Edit a Space",
                  link: "/studio/everything-about-space/how-to-edit",
                },
                {
                  label: "How to Archive a Space",
                  link: "/studio/everything-about-space/how-to-archive",
                },
                {
                  label: "Space Actions",
                  link: "/studio/everything-about-space/space-actions",
                },
              ],
            },
            {
              label: "Add, Issue & Revoke Records",
              collapsed: true,
              items: [
                {
                  label: "What is a #MARK",
                  link: "/studio/add-manage-records/hashmark",
                },
                {
                  label: "Add and Issue a Single Record",
                  link: "/studio/add-manage-records/add-single-record",
                },
                {
                  label: "Add and Issue Bulk Records",
                  link: "/studio/add-manage-records/add-bulk-records",
                },
                {
                  label: "Edit Bulk Records",
                  link: "/studio/add-manage-records/edit-bulk-records",
                },
                {
                  label: "How to Revoke Credentials",
                  link: "/studio/add-manage-records/revoke-record",
                },
                {
                  label: "How to Reshare a Credential",
                  link: "/studio/add-manage-records/reshare",
                },
                {
                  label: "View Individual Record Details",
                  link: "/studio/add-manage-records/record-details",
                },
              ],
            },
            {
              label: "Endpoints",
              collapsed: true,
              items: [
                {
                  label: "Create space",
                  link: "/studio/endpoints/create-space",
                },
                {
                  label: "Create record & issue",
                  link: "/studio/endpoints/create-record-and-issue",
                },
                {
                  label: "Bulk upload issue",
                  link: "/studio/endpoints/bulk-record-issue",
                },
                {
                  label: "Revoke record",
                  link: "/studio/endpoints/revoke-record",
                },
                {
                  label: "Get template data",
                  link: "/studio/endpoints/get-template-data",
                },
              ],
            },
          ],
        },
        {
          label: "Schema Browser",
          autogenerate: { directory: "schema-browser" },
          badge: { text: "Hidden-badge", variant: "caution" },
          collapsed: true,
        },
        {
          label: "Designer",
          autogenerate: { directory: "designer" },
          badge: { text: "Hidden-badge", variant: "caution" },
          collapsed: true,
        },
      ],
      lastUpdated: true,
    }),
  ],
});
