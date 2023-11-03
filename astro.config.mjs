import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import tailwind from "@astrojs/tailwind";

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
      title: "#Mark Studio Docs",
      editLink: {
        baseUrl: "https://github.com/dhiway/studio-documentation/tree/master/",
      },
      sidebar: [
        {
          label: "#Mark Studio",
          collapsed: true,
          items: [
            // Each item here is one entry in the navigation menu.
            {
              label: "Studio overview",
              link: "/studio/overview/",
            },
            {
              label: "New to studio",
              items: [
                {
                  label: "Signup and activate",
                  link: "/studio/new-to-studio/signup-and-activate",
                },
                {
                  label: "How to login",
                  link: "/studio/new-to-studio/how-to-login",
                },
                {
                  label: "Dashboard",
                  link: "/studio/new-to-studio/dashboard",
                },
                {
                  label: "Setting up organisational details",
                  link: "/studio/new-to-studio/organisation-details",
                },
                {
                  label: "Grant team access",
                  link: "/studio/new-to-studio/team-access",
                },
                {
                  label: "Get tech support",
                  link: "/studio/new-to-studio/tech-support",
                },
              ],
            },
            {
              label: "Everything about space",
              items: [
                {
                  label: "How to create a space",
                  link: "/studio/everything-about-space/how-to-create",
                },
                {
                  label: "How to edit a space",
                  link: "/studio/everything-about-space/how-to-edit",
                },
                {
                  label: "How to archive a space",
                  link: "/studio/everything-about-space/how-to-archive",
                },
                {
                  label: "Space actions",
                  link: "/studio/everything-about-space/space-actions",
                },
              ],
            },
            {
              label: "Add, issue & revoke records",
              items: [
                {
                  label: "What is a Hashmark",
                  link: "/studio/add-manage-records/hashmark",
                },
                {
                  label: "Add and issue a single record",
                  link: "/studio/add-manage-records/add-single-record",
                },
                {
                  label: "Add and issue bulk records",
                  link: "/studio/add-manage-records/add-bulk-records",
                },
                {
                  label: "How to revoke credentials",
                  link: "/studio/add-manage-records/revoke-record",
                },
                {
                  label: "How to reshare a credential",
                  link: "/studio/add-manage-records/reshare",
                },
                {
                  label: "View indivisual record details",
                  link: "/studio/add-manage-records/record-details",
                },
              ],
            },
          ],
        },
        {
          label: "Schema Browser",
          autogenerate: {
            directory: "schema-browser",
          },
          collapsed: true,
        },
        {
          label: "Designer",
          autogenerate: {
            directory: "designer",
          },
        },
      ],
      lastUpdated: true,
    }),
    tailwind(),
  ],
});
