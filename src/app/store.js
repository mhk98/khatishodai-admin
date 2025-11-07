// import cartSlice from "@/Redux-Thunk/reducers/cartSlice";

import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../features/auth/auth";
import { bannerApi } from "../features/banner/banner";
import { aboutUsApi } from "../features/aboutUs/aboutUs";
import { featureApi } from "../features/feature/feature";
import { requirementsApi } from "../features/requirements/requirements";
import { RequirementApi } from "../features/requirement/requirement";
import { CustomizeApi } from "../features/customize/customize";
import { FeedbackApi } from "../features/feedback/feedback";
import { contactApi } from "../features/contact/contact";
import { OrderApi } from "../features/order/order";
import { categoryApi } from "../features/category/category";
import { subCategoryHeadingApi } from "../features/subCategoryHeading/subCategoryHeading";
import { subCategoryItemApi } from "../features/subCategory/subCategory";
import { ProductApi } from "../features/product/product";
import { BlogApi } from "../features/blog/blog";

const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [BlogApi.reducerPath]: BlogApi.reducer,
    [ProductApi.reducerPath]: ProductApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [subCategoryItemApi.reducerPath]: subCategoryItemApi.reducer,
    [subCategoryHeadingApi.reducerPath]: subCategoryHeadingApi.reducer,
    [OrderApi.reducerPath]: OrderApi.reducer,
    [bannerApi.reducerPath]: bannerApi.reducer,
    [aboutUsApi.reducerPath]: aboutUsApi.reducer,
    [featureApi.reducerPath]: featureApi.reducer,
    [requirementsApi.reducerPath]: requirementsApi.reducer,
    [RequirementApi.reducerPath]: RequirementApi.reducer,
    [CustomizeApi.reducerPath]: CustomizeApi.reducer,
    [FeedbackApi.reducerPath]: FeedbackApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      bannerApi.middleware,
      BlogApi.middleware,
      ProductApi.middleware,
      categoryApi.middleware,
      subCategoryItemApi.middleware,
      subCategoryHeadingApi.middleware,
      aboutUsApi.middleware,
      featureApi.middleware,
      requirementsApi.middleware,
      RequirementApi.middleware,
      OrderApi.middleware,
      CustomizeApi.middleware,
      FeedbackApi.middleware,
      contactApi.middleware
    ),
});

export default store;
