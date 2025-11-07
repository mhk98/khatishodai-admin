/**
 * ⚠ These are used just to render the Sidebar!
 * You can include any link here, local or external.
 *
 * If you're looking to actual Router routes, go to
 * `routes/index.js`
 */
const routes = [
  // {
  //   path: "/app/dashboard", // the url
  //   icon: "HomeIcon", // the component being exported from icons/index.js
  //   name: "Dashboard", // name that appear in Sidebar
  //   roles: ["admin", "employee", "superAdmin", "student"],
  // },

  {
    path: "/app/user-management",
    icon: "PeopleIcon",
    name: "User Management",
    roles: ["admin", "employee", "superAdmin", "user"],
  },

  {
    path: "/app/category",
    icon: "PeopleIcon",
    name: "Category",
    roles: ["admin", "employee", "superAdmin", "user"],
  },
  {
    path: "/app/subcategory-heading",
    icon: "PeopleIcon",
    name: "Subcategory Heading",
    roles: ["admin", "employee", "superAdmin", "user"],
  },
  {
    path: "/app/subcategory",
    icon: "PeopleIcon",
    name: "Subcategory",
    roles: ["admin", "employee", "superAdmin", "user"],
  },

  {
    path: "/app/product",
    icon: "PeopleIcon",
    name: "Product",
    roles: ["admin", "employee", "superAdmin", "user"],
  },
  {
    path: "/app/order",
    icon: "PeopleIcon",
    name: "Order",
    roles: ["admin", "employee", "superAdmin", "user"],
  },
  {
    path: "/app/blog",
    icon: "PeopleIcon",
    name: "Blog",
    roles: ["admin", "employee", "superAdmin", "user"],
  },
  {
    path: "/app/profile",
    icon: "PeopleIcon",
    name: "Profile",
    roles: ["admin", "employee", "superAdmin", "user"],
  },
];

export default routes;
