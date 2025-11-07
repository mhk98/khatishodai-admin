// import React, { useEffect, useState } from "react";
// import {
//   Input,
//   Label,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   Button,
// } from "@windmill/react-ui";
// import toast from "react-hot-toast";
// import { BiSolidTrashAlt } from "react-icons/bi";
// import { LiaEditSolid } from "react-icons/lia";
// import { useForm } from "react-hook-form";
// import {
//   useDeleteProductMutation,
//   useGetAllProductQuery,
//   useUpdateProductMutation,
// } from "../../features/product/product";
// import { Editor } from "@tinymce/tinymce-react";

// const ProductTable = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [startPage, setStartPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [pagesPerSet, setPagesPerSet] = useState(10);
//   const [itemsPerPage] = useState(10);

//   // Search input states
//   const [titleInput, setTitleInput] = useState("");
//   const [searchActive, setSearchActive] = useState(false);
//   const [searchFilter, setSearchFilter] = useState({
//     title: "",
//   });

//   const { data, isLoading, isError, error, refetch } = useGetAllProductQuery(
//     {
//       ...(searchActive ? searchFilter : {}),
//       page: currentPage,
//       limit: itemsPerPage,
//     },
//     { refetchOnMountOrArgChange: true }
//   );

//   const [products, setProducts] = useState([]);
//   const [updateProduct] = useUpdateProductMutation();
//   const [deleteProduct] = useDeleteProductMutation();

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     reset,
//     formState: { errors },
//   } = useForm();

//   const [productId, setProductId] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [defaultImage, setDefaultImage] = useState(null);
//   const [galleryImages, setGalleryImages] = useState([]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 640) setPagesPerSet(5);
//       else if (window.innerWidth < 1024) setPagesPerSet(7);
//       else setPagesPerSet(10);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     if (isError) {
//       console.error("Error fetching product data", error);
//     } else if (!isLoading && data) {
//       setProducts(data.data);
//       setTotalPages(Math.ceil(data.meta.total / itemsPerPage));
//     }
//   }, [data, isLoading, isError, error, itemsPerPage]);

//   const handleOpenModal = (product) => {
//     setProductId(product.id);
//     // Set form values from the product data
//     setValue("title", product.title);
//     setValue("short_description", product.short_description);
//     setValue("purchase_price", product.purchase_price);
//     setValue("price", product.price);
//     setValue("description", product.description);
//     // Note: Image values are not set directly, as file inputs are uncontrolled
//     // We'll just clear the old files.
//     setDefaultImage(null);
//     setGalleryImages([]);
//     setIsModalOpen(true);
//   };

//   // Handle default image upload
//   const handleDefaultImage = (e) => {
//     setDefaultImage(e.target.files[0]);
//   };

//   // Handle gallery images upload
//   const handleGalleryImages = (e) => {
//     setGalleryImages([...e.target.files]);
//   };

//   const handleEditorChange = (content) => {
//     setValue("text", content);
//   };

//   // Handle form submit
//   const handleEdit = async (formData) => {
//     try {
//       const data = new FormData();
//       data.append("title", formData.title);
//       data.append("category_id", formData.category_id);
//       data.append("subCategoryItem_id", formData.subCategoryItem_id);
//       data.append("short_description", formData.short_description);
//       data.append("description", formData.description);
//       data.append("weight", formData.weight);
//       data.append("purchase_price", formData.purchase_price);
//       data.append("price", formData.price);

//       if (defaultImage) {
//         data.append("default_image", defaultImage);
//       }

//       if (galleryImages.length > 0) {
//         galleryImages.forEach((img) => {
//           data.append("gallery_images", img);
//         });
//       }

//       const response = await updateProduct({ id: productId, data });

//       if (response.data?.success === true) {
//         toast.success("✅ Product Updated Successfully!");
//         refetch(); // Refetch data after successful update
//         setIsModalOpen(false);
//       } else {
//         toast.error(response.error?.data?.message || "Update failed.");
//       }
//     } catch (error) {
//       console.error("❌ Error:", error);
//       toast.error("Failed to update product!");
//     }
//   };

//   const handleDeleteProduct = async (id) => {
//     try {
//       const res = await deleteProduct(id);
//       if (res.data?.success) {
//         toast.success(res.data.message);
//         refetch();
//       } else {
//         toast.error(res.error?.data?.message || "Deletion failed.");
//       }
//     } catch {
//       toast.error("An unexpected error occurred.");
//     }
//   };

//   const handleSearch = () => {
//     setCurrentPage(1);
//     setStartPage(1);
//     setSearchActive(true);
//     setSearchFilter({
//       title: titleInput,
//     });
//   };

//   const handleClearSearch = () => {
//     setTitleInput("");
//     setSearchFilter({ title: "" });
//     setSearchActive(false);
//     setCurrentPage(1);
//     setStartPage(1);
//   };

//   //Pagination
//   const endPage = Math.min(startPage + pagesPerSet - 1, totalPages);
//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//     if (pageNumber < startPage) setStartPage(pageNumber);
//     else if (pageNumber > endPage) setStartPage(pageNumber - pagesPerSet + 1);
//   };

//   const handlePreviousSet = () =>
//     setStartPage(Math.max(startPage - pagesPerSet, 1));
//   const handleNextSet = () =>
//     setStartPage(
//       Math.min(startPage + pagesPerSet, totalPages - pagesPerSet + 1)
//     );

//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const response = await fetch(`https://backend.eaconsultancy.info/api/v1/category`);
//         if (!response.ok) {
//           throw new Error("Network response was not ok");
//         }
//         const data = await response.json();
//         setCategories(data.data);
//       } catch (error) {
//         console.error("Error fetching categories:", error);
//       }
//     };

//     fetchCategories();
//   }, []);

//   const [subCategories, setSubCategories] = useState([]);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const response = await fetch(
//           `https://backend.eaconsultancy.info/api/v1/subCategoryItem`
//         );
//         if (!response.ok) {
//           throw new Error("Network response was not ok");
//         }
//         const data = await response.json();
//         setSubCategories(data.data);
//       } catch (error) {
//         console.error("Error fetching categories:", error);
//       }
//     };

//     fetchCategories();
//   }, []);

//   console.log("categories", categories);
//   console.log("subCategories", subCategories);

//   return (
//     <div className="w-full bg-white rounded-lg shadow-sm p-4">
//       {/* Search Filters */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//         <Label>
//           <span>Title</span>
//           <Input
//             value={titleInput}
//             onChange={(e) => setTitleInput(e.target.value)}
//             className="mt-1"
//             placeholder="Title"
//           />
//         </Label>
//         <div className="flex items-end gap-2">
//           <Button
//             onClick={handleSearch}
//             className="w-full bg-brandRed text-white"
//           >
//             Search
//           </Button>
//           <Button
//             onClick={handleClearSearch}
//             className="w-full bg-brandRed text-white"
//           >
//             Clear
//           </Button>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="w-full overflow-x-auto">
//         <table className="w-full text-sm text-left text-gray-700 bg-white shadow-md rounded-lg">
//           <thead>
//             <tr className="bg-gray-100 text-left">
//               <th className="p-3">Title</th>
//               <th className="p-3">Short Description</th>
//               <th className="p-3">Description</th>
//               <th className="p-3">Weight</th>
//               <th className="p-3"> Purchase Price</th>
//               <th className="p-3">Selling Price</th>
//               <th className="p-3">Default Image</th>
//               <th className="p-3">Gallery Images</th>
//               <th className="p-3">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {products?.map((product) => (
//               <tr key={product.id} className="align-middle">
//                 <td className="p-3">{product.title}</td>
//                 <td className="p-3">{product.short_description}</td>
//                 <td className="p-3">
//                   <div
//                     dangerouslySetInnerHTML={{ __html: product.description }}
//                   />
//                 </td>
//                 <td className="p-3">{product.weight}</td>
//                 <td className="p-3">{product.purchase_price}</td>
//                 <td className="p-3">{product.price}</td>
//                 <td className="p-3">
//                   <img
//                     src={`https://backend.eaconsultancy.info${product.default_image}`}
//                     alt={product.title}
//                     className="w-16 h-16 object-cover rounded"
//                   />
//                 </td>
//                 <td className="p-3">
//                   <div className="flex gap-1">
//                     {JSON.parse(product.gallery_images).map((img, i) => (
//                       <img
//                         key={i}
//                         src={`https://backend.eaconsultancy.info${img}`}
//                         alt={`${product.title} gallery image ${i}`}
//                         className="w-16 h-16 object-cover rounded"
//                       />
//                     ))}
//                   </div>
//                 </td>
//                 <td className="p-3">
//                   <div className="flex gap-2 text-red-500">
//                     <BiSolidTrashAlt
//                       onClick={() => handleDeleteProduct(product.id)}
//                       className="cursor-pointer"
//                     />
//                     <LiaEditSolid
//                       //   onClick={() => handleOpenModal(product)}
//                       onClick={() => {
//                         document.getElementById("my_modal_4").showModal();
//                         // eslint-disable-next-line no-undef
//                         // handleEditUser(user);
//                       }}
//                       className="cursor-pointer"
//                     />
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-center space-x-2 mt-6">
//         <button
//           onClick={handlePreviousSet}
//           disabled={startPage === 1}
//           className="px-3 py-2 text-white bg-brandRed rounded-md disabled:bg-brandDisable"
//         >
//           Prev
//         </button>
//         {[...Array(endPage - startPage + 1)].map((_, idx) => {
//           const pageNum = startPage + idx;
//           return (
//             <button
//               key={pageNum}
//               onClick={() => handlePageChange(pageNum)}
//               className={`px-3 py-2 text-white rounded-md transition ${
//                 pageNum === currentPage
//                   ? "bg-brandRed"
//                   : "bg-brandDisable hover:bg-brandRed"
//               }`}
//             >
//               {pageNum}
//             </button>
//           );
//         })}
//         <button
//           onClick={handleNextSet}
//           disabled={endPage === totalPages}
//           className="px-3 py-2 text-white bg-brandRed rounded-md disabled:bg-brandDisable"
//         >
//           Next
//         </button>
//       </div>

//       {/* Edit Modal */}
//       {/* <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
//         <ModalHeader className="mb-4">Edit Product Information</ModalHeader>
//         <ModalBody> */}
//       <dialog id="my_modal_4" className="modal">
//         <form
//           className="space-y-4 w-full max-w-2xl"
//           onSubmit={handleSubmit(handleEdit)}
//         >
//           <div>
//             <label className="block text-gray-700 text-left">Title</label>
//             <Input
//               type="text"
//               className="w-full border rounded p-2"
//               {...register("title", { required: "Title is required" })}
//             />
//             {errors.title && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.title.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="block text-gray-700 text-left">
//               Short Description
//             </label>
//             <textarea
//               className="w-full border rounded p-2"
//               {...register("short_description", {})}
//             />
//             {errors.short_description && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.short_description.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="block text-gray-700 text-left">Description</label>
//             <Editor
//               apiKey="fmljm0xvo4qvhqyeozgqyvl07anhguhupqc6hp8mc78v1rbz"
//               initialValue={""}
//               onEditorChange={handleEditorChange}
//               init={{
//                 height: 300,
//                 menubar: false,
//                 plugins: [
//                   "advlist",
//                   "autolink",
//                   "lists",
//                   "link",
//                   "image",
//                   "charmap",
//                   "preview",
//                   "anchor",
//                   "searchreplace",
//                   "visualblocks",
//                   "code",
//                   "fullscreen",
//                   "insertdatetime",
//                   "media",
//                   "table",
//                   "help",
//                   "wordcount",
//                 ],
//                 toolbar:
//                   "undo redo | blocks | bold italic forecolor | alignleft aligncenter " +
//                   "alignright alignjustify | bullist numlist outdent indent | removeformat | help",
//               }}
//             />
//           </div>

//           {/* Weight */}
//           <div>
//             <label className="block text-gray-700 text-left">Weight</label>
//             <Input
//               type="text"
//               className="w-full border rounded p-2"
//               {...register("weight")}
//             />
//             {errors.weight && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.weight.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="block text-gray-700 text-left">
//               Purchase Price
//             </label>
//             <Input
//               type="number"
//               className="w-full border rounded p-2"
//               {...register("purchase_price")}
//             />
//             {errors.purchase_price && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.purchase_price.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="block text-gray-700 text-left">Price</label>
//             <Input
//               type="number"
//               className="w-full border rounded p-2"
//               {...register("price")}
//             />
//             {errors.price && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.price.message}
//               </p>
//             )}
//           </div>
//           <div>
//             <Label>
//               <span>Category</span>
//               <select
//                 {...register("category_id")}
//                 name="category_id"
//                 className="input input-bordered w-full p-2 border border-gray-300"
//               >
//                 <option value="">Select Category</option>
//                 {categories.map((category) => (
//                   <option key={category.categoryId} value={category.categoryId}>
//                     {category.text}
//                   </option>
//                 ))}
//               </select>
//             </Label>
//             {errors.category_id && (
//               <p className="text-red-500 text-sm">
//                 {errors.category_id.message}
//               </p>
//             )}
//           </div>
//           <div>
//             <Label>
//               <span>Sub Category</span>
//               <select
//                 {...register("subCategoryItem_id")}
//                 name="subCategoryItem_id"
//                 className="input input-bordered w-full p-2 border border-gray-300"
//               >
//                 <option value="">Select Sub Category</option>
//                 {subCategories.map((subCategory) => (
//                   <option
//                     key={subCategory.subCategory_id}
//                     value={subCategory.subCategory_id}
//                   >
//                     {subCategory.subCategoryItemTitle}
//                   </option>
//                 ))}
//               </select>
//             </Label>
//             {errors.subCategoryItem_id && (
//               <p className="text-red-500 text-sm">
//                 {errors.subCategoryItem_id.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="block text-gray-700 text-left">
//               Default Image
//             </label>
//             <Input
//               type="file"
//               accept="image/*"
//               onChange={handleDefaultImage}
//               className="w-full border p-2 rounded"
//             />
//             {defaultImage && (
//               <img
//                 src={URL.createObjectURL(defaultImage)}
//                 alt="Preview"
//                 className="mt-2 w-32 h-32 object-cover rounded"
//               />
//             )}
//           </div>

//           <div>
//             <label className="block text-gray-700 text-left">
//               Gallery Images
//             </label>
//             <Input
//               type="file"
//               accept="image/*"
//               multiple
//               onChange={handleGalleryImages}
//               className="w-full border p-2 rounded"
//             />
//             <div className="flex flex-wrap gap-2 mt-2">
//               {galleryImages.map((img, idx) => (
//                 <img
//                   key={idx}
//                   src={URL.createObjectURL(img)}
//                   alt="Preview"
//                   className="w-20 h-20 object-cover rounded"
//                 />
//               ))}
//             </div>
//           </div>

//           <div className="flex justify-end space-x-2 mt-4">
//             <button
//               type="button"
//               className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
//               onClick={() => document.getElementById("my_modal_4").close()}
//             >
//               Close
//             </button>
//             <button
//               type="submit"
//               className="px-4 py-2 bg-brandRed text-white rounded hover:bg-brandRed"
//               onClick={() => document.getElementById("my_modal_4").close()}
//             >
//               Save
//             </button>
//           </div>
//         </form>
//       </dialog>
//       {/* </ModalBody>
//       </Modal> */}
//     </div>
//   );
// };

// export default ProductTable;

import React, { useEffect, useState } from "react";
import { Input, Label, Button } from "@windmill/react-ui";
import toast from "react-hot-toast";
import { BiSolidTrashAlt } from "react-icons/bi";
import { LiaEditSolid } from "react-icons/lia";
import { useForm } from "react-hook-form";
import {
  useDeleteProductMutation,
  useGetAllProductQuery,
  useUpdateProductMutation,
} from "../../features/product/product";
import { Editor } from "@tinymce/tinymce-react";

const ProductTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [startPage, setStartPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pagesPerSet, setPagesPerSet] = useState(10);
  const [itemsPerPage] = useState(10);

  // Search input states
  const [titleInput, setTitleInput] = useState("");
  const [searchActive, setSearchActive] = useState(false);
  const [searchFilter, setSearchFilter] = useState({ title: "" });

  const { data, isLoading, isError, error, refetch } = useGetAllProductQuery(
    {
      ...(searchActive ? searchFilter : {}),
      page: currentPage,
      limit: itemsPerPage,
    },
    { refetchOnMountOrArgChange: true }
  );

  const [products, setProducts] = useState([]);
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const [productId, setProductId] = useState("");
  const [defaultImage, setDefaultImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setPagesPerSet(5);
      else if (window.innerWidth < 1024) setPagesPerSet(7);
      else setPagesPerSet(10);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isError) {
      console.error("Error fetching product data", error);
    } else if (!isLoading && data) {
      setProducts(data.data);
      setTotalPages(Math.ceil(data.meta.total / itemsPerPage));
    }
  }, [data, isLoading, isError, error, itemsPerPage]);

  const handleOpenModal = (product) => {
    setProductId(product.id);

    // Set form values from product data
    setValue("title", product.title);
    setValue("short_description", product.short_description);
    setValue("purchase_price", product.purchase_price);
    setValue("price", product.price);
    setValue("description", product.description);
    setValue("weight", product.weight);
    setValue("category_id", product.category_id);
    setValue("subCategoryItem_id", product.subCategoryItem_id);

    // Set existing images for preview
    setDefaultImage(product.default_image || null);
    setGalleryImages(
      product.gallery_images ? JSON.parse(product.gallery_images || "[]") : []
    );

    document.getElementById("my_modal_4").showModal();
  };

  // Handle image uploads
  const handleDefaultImage = (e) => setDefaultImage(e.target.files[0]);
  const handleGalleryImages = (e) => setGalleryImages([...e.target.files]);

  const handleEditorChange = (content) => {
    setValue("description", content);
  };

  const handleEdit = async (formData) => {
    try {
      const form = new FormData();
      form.append("title", formData.title);
      form.append("category_id", formData.category_id);
      form.append("subCategoryItem_id", formData.subCategoryItem_id);
      form.append("short_description", formData.short_description);
      form.append("description", formData.description);
      form.append("weight", formData.weight);
      form.append("purchase_price", formData.purchase_price);
      form.append("price", formData.price);

      if (defaultImage instanceof File) {
        form.append("default_image", defaultImage);
      }
      if (galleryImages.length > 0 && galleryImages[0] instanceof File) {
        galleryImages.forEach((img) => form.append("gallery_images", img));
      }

      const response = await updateProduct({ id: productId, data: form });

      if (response.data?.success === true) {
        toast.success("✅ Product Updated Successfully!");
        refetch();
        document.getElementById("my_modal_4").close();
      } else {
        toast.error(response.error?.data?.message || "Update failed.");
      }
    } catch (err) {
      console.error("❌ Error:", err);
      toast.error("Failed to update product!");
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      const res = await deleteProduct(id);
      if (res.data?.success) {
        toast.success(res.data.message);
        refetch();
      } else {
        toast.error(res.error?.data?.message || "Deletion failed.");
      }
    } catch {
      toast.error("An unexpected error occurred.");
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    setStartPage(1);
    setSearchActive(true);
    setSearchFilter({ title: titleInput });
  };

  const handleClearSearch = () => {
    setTitleInput("");
    setSearchFilter({ title: "" });
    setSearchActive(false);
    setCurrentPage(1);
    setStartPage(1);
  };

  //Pagination
  const endPage = Math.min(startPage + pagesPerSet - 1, totalPages);
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    if (pageNumber < startPage) setStartPage(pageNumber);
    else if (pageNumber > endPage) setStartPage(pageNumber - pagesPerSet + 1);
  };

  const handlePreviousSet = () =>
    setStartPage(Math.max(startPage - pagesPerSet, 1));
  const handleNextSet = () =>
    setStartPage(
      Math.min(startPage + pagesPerSet, totalPages - pagesPerSet + 1)
    );

  // Fetch categories & subcategories
  useEffect(() => {
    fetch("https://backend.eaconsultancy.info/api/v1/category")
      .then((res) => res.json())
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Error fetching categories:", err));

    fetch("https://backend.eaconsultancy.info/api/v1/subCategoryItem")
      .then((res) => res.json())
      .then((res) => setSubCategories(res.data))
      .catch((err) => console.error("Error fetching subCategories:", err));
  }, []);

  return (
    <div className="w-full bg-white rounded-lg shadow-sm p-4">
      {/* Search Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Label>
          <span>Title</span>
          <Input
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            className="mt-1"
            placeholder="Title"
          />
        </Label>
        <div className="flex items-end gap-2">
          <Button
            onClick={handleSearch}
            className="w-full bg-brandRed text-white"
          >
            Search
          </Button>
          <Button
            onClick={handleClearSearch}
            className="w-full bg-brandRed text-white"
          >
            Clear
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-700 bg-white shadow-md rounded-lg">
          <thead>
            <tr>
              <th className="px-4 py-2 border-b">#</th>
              <th className="p-3">Title</th>
              {/* <th className="p-3">Short Description</th> */}
              <th className="p-3">Description</th>
              <th className="p-3">Weight</th>
              <th className="p-3"> Purchase Price</th>
              <th className="p-3">Selling Price</th>
              <th className="p-3">Default Image</th>
              <th className="p-3">Gallery Images</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product, index) => (
              <tr key={product.id}>
                <td className="px-4 py-2 border-b">{index + 1}</td>
                <td className="px-4 py-2 border-b">{product.title}</td>
                {/* <td className="px-4 py-2 border-b">
                  {product.short_description}
                </td> */}
                <td className="p-3">
                  <div
                    dangerouslySetInnerHTML={{ __html: product.description }}
                  />
                </td>
                <td className="px-4 py-2 border-b">{product.weight}</td>
                <td className="px-4 py-2 border-b">{product.purchase_price}</td>
                <td className="px-4 py-2 border-b">{product.price}</td>
                <td className="px-4 py-2 border-b">
                  {product.default_image && (
                    <img
                      src={`https://backend.eaconsultancy.info${product.default_image}`}
                      alt={product.title}
                      className="h-12 w-12 object-cover rounded"
                    />
                  )}
                </td>

                <td className="p-3">
                  <div className="flex gap-2 overflow-x-auto max-w-full">
                    {product.gallery_images &&
                      JSON.parse(product.gallery_images || "[]")?.map(
                        (img, i) => (
                          <img
                            key={i}
                            src={`https://backend.eaconsultancy.info${img}`}
                            alt="gallery"
                            className="h-12 w-12 object-cover rounded shrink-0"
                          />
                        )
                      )}
                  </div>
                </td>

                <td className="px-4 py-2 flex gap-3">
                  <div className="flex gap-2 text-red-500">
                    <BiSolidTrashAlt
                      onClick={() => handleDeleteProduct(product.id)}
                      className="cursor-pointer"
                    />
                    <LiaEditSolid
                      onClick={() => handleOpenModal(product)}
                      className="cursor-pointer"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center space-x-2 mt-6">
        <button
          onClick={handlePreviousSet}
          disabled={startPage === 1}
          className="px-3 py-2 text-white bg-brandRed rounded-md disabled:bg-brandDisable"
        >
          Prev
        </button>
        {[...Array(endPage - startPage + 1)]?.map((_, idx) => {
          const pageNum = startPage + idx;
          return (
            <button
              key={pageNum}
              onClick={() => handlePageChange(pageNum)}
              className={`px-3 py-2 text-white rounded-md transition ${
                pageNum === currentPage
                  ? "bg-brandRed"
                  : "bg-brandDisable hover:bg-brandRed"
              }`}
            >
              {pageNum}
            </button>
          );
        })}
        <button
          onClick={handleNextSet}
          disabled={endPage === totalPages}
          className="px-3 py-2 text-white bg-brandRed rounded-md disabled:bg-brandDisable"
        >
          Next
        </button>
      </div>

      {/* Edit Modal */}
      <dialog id="my_modal_4" className="modal">
        <form
          className="space-y-4 w-full max-w-2xl"
          onSubmit={handleSubmit(handleEdit)}
        >
          <h2 className="text-xl font-semibold mb-4">Edit Product</h2>

          <div>
            <label className="block text-gray-700 text-left">Title</label>
            <Input
              type="text"
              {...register("title", { required: "Title is required" })}
            />
            {errors.title && (
              <p className="text-red-500 text-sm">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 text-left">
              Short Description
            </label>
            <textarea
              className="w-full border rounded p-2"
              {...register("short_description")}
            />
          </div>

          <div>
            <label className="block text-gray-700 text-left">Description</label>
            <Editor
              apiKey="fmljm0xvo4qvhqyeozgqyvl07anhguhupqc6hp8mc78v1rbz"
              initialValue=""
              value=""
              onEditorChange={handleEditorChange}
              init={{
                height: 300,
                menubar: false,
                plugins: [
                  "advlist",
                  "autolink",
                  "lists",
                  "link",
                  "image",
                  "charmap",
                  "preview",
                  "anchor",
                  "searchreplace",
                  "visualblocks",
                  "code",
                  "fullscreen",
                  "insertdatetime",
                  "media",
                  "table",
                  "help",
                  "wordcount",
                ],
                toolbar:
                  "undo redo | blocks | bold italic forecolor | alignleft aligncenter " +
                  "alignright alignjustify | bullist numlist outdent indent | removeformat | help",
              }}
            />
          </div>

          <div>
            <label className="block text-gray-700 text-left">Weight</label>
            <Input type="text" {...register("weight")} />
          </div>

          <div>
            <label className="block text-gray-700 text-left">
              Purchase Price
            </label>
            <Input type="number" {...register("purchase_price")} />
          </div>

          <div>
            <label className="block text-gray-700 text-left">Price</label>
            <Input type="number" {...register("price")} />
          </div>

          <div>
            <Label>
              <span>Category</span>
              <select
                {...register("category_id")}
                className="input input-bordered w-full p-2 border"
              >
                <option value="">Select Category</option>
                {categories?.map((c) => (
                  <option
                    key={c.categoryId || c.id}
                    value={c.categoryId || c.id}
                  >
                    {c.text}
                  </option>
                ))}
              </select>
            </Label>
          </div>

          <div>
            <Label>
              <span>Sub Category</span>
              <select
                {...register("subCategoryItem_id")}
                className="input input-bordered w-full p-2 border"
              >
                <option value="">Select Sub Category</option>
                {subCategories?.map((s) => (
                  <option key={s.subCategory_id} value={s.subCategory_id}>
                    {s.subCategoryItemTitle}
                  </option>
                ))}
              </select>
            </Label>
          </div>

          <div>
            <label className="block text-gray-700 text-left">
              Default Image
            </label>
            <Input type="file" accept="image/*" onChange={handleDefaultImage} />
            {defaultImage && !(defaultImage instanceof File) && (
              <img
                src={`https://backend.eaconsultancy.info${defaultImage}`}
                alt="Current"
                className="mt-2 w-32 h-32 object-cover rounded"
              />
            )}
            {defaultImage instanceof File && (
              <img
                src={URL.createObjectURL(defaultImage)}
                alt="Preview"
                className="mt-2 w-32 h-32 object-cover rounded"
              />
            )}
          </div>

          <div>
            <label className="block text-gray-700 text-left">
              Gallery Images
            </label>
            <Input
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryImages}
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {galleryImages?.map((img, idx) =>
                img instanceof File ? (
                  <img
                    key={idx}
                    src={URL.createObjectURL(img)}
                    alt="Preview"
                    className="w-20 h-20 object-cover rounded"
                  />
                ) : (
                  <img
                    key={idx}
                    src={`https://backend.eaconsultancy.info${img}`}
                    alt="Current"
                    className="w-20 h-20 object-cover rounded"
                  />
                )
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
              onClick={() => document.getElementById("my_modal_4").close()}
            >
              Close
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="px-4 py-2 bg-brandRed text-white rounded hover:bg-red-700 disabled:opacity-50"
            >
              {isUpdating ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
};

export default ProductTable;
