import { lazy } from "react";
import UserManagement from "../pages/UserManagement";
import Banner from "../components/Home/Banner/Banner";
import AboutUs from "../components/Home/AboutUs/AboutUs";
import Feature from "../components/Home/Feature/Feature";
import Profile from "../components/Profile";
import Requirements from "../components/Home/Requirements/Requirements";
import Requirement from "../components/Home/Requirement/Requirement";
import Customize from "../components/Home/Customize/Customize";
import Feedback from "../components/Home/Feedback/Feedback";
import Contact from "../components/Home/Contact/Contact";
import Product from "../components/Product/Product";
import Order from "../components/Order/Order";
import Category from "../components/Category/Category";
import SubCategory from "../components/SubCategory/SubCategory";
import SubCategoryHeading from "../components/SubCategoryHeading/SubCategoryHeading";
import Blog from "../components/Blog/Blog";

// use lazy for better code splitting, a.k.a. load faster
const Dashboard = lazy(() => import("../pages/Dashboard"));
const Modals = lazy(() => import("../pages/Modals"));
const Tables = lazy(() => import("../pages/Tables"));
const Page404 = lazy(() => import("../pages/404"));
const Blank = lazy(() => import("../pages/Blank"));

/**
 * ⚠ These are internal routes!
 * They will be rendered inside the app, using the default `containers/Layout`.
 * If you want to add a route to, let's say, a landing page, you should add
 * it to the `App`'s router, exactly like `Login`, `CreateAccount` and other pages
 * are routed.
 *
 * If you're looking for the links rendered in the SidebarContent, go to
 * `routes/sidebar.js`
 */
const routes = [
  {
    path: "/dashboard", // the url
    component: Dashboard, // view rendered
  },
  {
    path: "/user-management",
    component: UserManagement,
  },

  {
    path: "/banner",
    component: Banner,
  },
  {
    path: "/about-us",
    component: AboutUs,
  },
  {
    path: "/feature",
    component: Feature,
  },
  {
    path: "/category",
    component: Category,
  },
  {
    path: "/subcategory",
    component: SubCategory,
  },
  {
    path: "/subcategory-heading",
    component: SubCategoryHeading,
  },
  {
    path: "/requirements",
    component: Requirements,
  },
  {
    path: "/apply-requirement",
    component: Requirement,
  },
  {
    path: "/customize",
    component: Customize,
  },
  {
    path: "/feedback",
    component: Feedback,
  },
  {
    path: "/contact",
    component: Contact,
  },
  {
    path: "/product",
    component: Product,
  },
  {
    path: "/order",
    component: Order,
  },
  {
    path: "/blog",
    component: Blog,
  },
  {
    path: "/profile",
    component: Profile,
  },
  {
    path: "/tables",
    component: Tables,
  },
  {
    path: "/404",
    component: Page404,
  },
  {
    path: "/blank",
    component: Blank,
  },
];

export default routes;
