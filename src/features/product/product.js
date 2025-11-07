import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Helper function to get the auth token
const getAuthToken = () => {
  return localStorage.getItem("token"); // You can use sessionStorage or other storage methods as well
};

export const ProductApi = createApi({
  reducerPath: "ProductApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://backend.eaconsultancy.info/api/v1/",

    // This will attach the token to every request that requires authorization
    prepareHeaders: (headers) => {
      const token = getAuthToken(); // Retrieve token from storage
      if (token) {
        headers.set("Authorization", `Bearer ${token}`); // Add token to headers if available
      }
      return headers;
    },
  }),
  tagTypes: ["product"],
  endpoints: (build) => ({
    createProduct: build.mutation({
      query: (registerData) => ({
        url: "/product/create",
        method: "POST",
        body: registerData,
      }),
      invalidatesTags: ["product"],
    }),

    deleteProduct: build.mutation({
      query: (id) => ({
        url: `/product/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["product"],
    }),

    updateProduct: build.mutation({
      query: ({ id, data }) => ({
        url: `/product/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["product"],
    }),

    getAllProduct: build.query({
      query: () => ({
        url: "product",
      }),
      providesTags: ["product"],
      refetchOnMountOrArgChange: true,
    }),

    getProductDataById: build.query({
      query: (id) => ({
        url: `/product/${id}`,
      }),
      providesTags: ["product"],
      refetchOnMountOrArgChange: true,
      pollingInterval: 1000,
    }),
  }),
});

// Export hooks to use in your components
export const {
  useCreateProductMutation,
  useGetAllProductQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetProductDataByIdQuery,
} = ProductApi;
