import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      favicon: "/favicon.svg",
      logo: {
        alt: `MARK Studio Docs`,
        replacesTitle: true,
        light: "./src/assets/logo.svg",
        dark: "./src/assets/logo-dark.svg",
      },
      customCss: ["./src/custom.css"],
      title: "MARK Studio Docs",
      editLink: {
        baseUrl: "https://github.com/dhiway/studio-documentation/tree/master/",
      },
      sidebar: [
        {
          label: "MARK Studio",
          collapsed: true,
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "MARK Studio Overview", link: "/studio/overview/" },
            {
              label: "New to MARK Studio",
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
          ],
        },
        {
          label: "Schema Browser",
          autogenerate: { directory: "schema-browser" },
          collapsed: true,
        },
        {
          label: "Designer",
          autogenerate: { directory: "designer" },
        },
        {
          label: "Universal Benefits Architecture - UBA",
          autogenerate: { directory: "uba" },
          collapsed: true,
        },
      ],
      lastUpdated: true,
    }),
  ],
});
