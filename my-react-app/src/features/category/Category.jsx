import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  deleteCategory,
  updateCategory,
} from "../../features/category/categorySlice";
import { toast } from "react-toastify";
import { ChevronLeft, ChevronRight } from "lucide-react";
import LoadingSpinner from "../../components/LoaderSpinner";

const CategoryList = ({ role, onCategorySelect, selectedCategory }) => {
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((state) => state.category);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const scrollRef = useRef(null);

  const isFarmer = role === "farmer";

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteCategory(id))
      .unwrap()
      .then(() => toast.success("Category deleted"))
      .catch((err) => toast.error("Delete failed: " + err));
  };

  const handleEditClick = (cat) => {
    setEditId(cat.id);
    setEditName(cat.name);
    setPreview(cat.imageUrl);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editName.trim()) return toast.error("Category name is required");

    dispatch(updateCategory({ id: editId, name: editName, image: editImage }))
      .unwrap()
      .then(() => {
        toast.success("Category updated");
        setEditId(null);
        setEditName("");
        setEditImage(null);
        setPreview(null);
      })
      .catch((err) => toast.error("Update failed: " + err));
  };

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 300;
    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="p-4">
      {loading && <LoadingSpinner />}
      <button
        onClick={() => onCategorySelect(null)}
        className={`px-4 py-2 rounded-full border ${
          selectedCategory === null
            ? "bg-green-600 text-white"
            : "bg-white text-gray-700"
        }`}
      >
        All
      </button>
      {/* Arrows */}
      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border rounded-full p-1 shadow-md hover:bg-green-100 "
        >
          <ChevronLeft />
        </button>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-4 scrollbar-none px-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategorySelect(cat.id)}
              className={`min-w-[200px] bg-white p-4 rounded-lg shadow-md flex flex-col items-center justify-between transition-transform hover:scale-105 cursor-pointer ${
                selectedCategory === cat.id ? "ring-2 ring-green-500" : ""
              }`}
              // onClick={() => {
              //   if (editId !== cat.id) onCategorySelect(cat.id);
              // }}
            >
              {editId === cat.id ? (
                <form
                  onSubmit={handleEditSubmit}
                  className="flex flex-col gap-2 w-full items-center"
                >
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="border p-2 rounded w-full"
                    placeholder="Enter category name"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      setEditImage(file);
                      if (file) setPreview(URL.createObjectURL(file));
                    }}
                  />
                  {preview && (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-16 h-16 object-cover rounded-full border mt-2"
                    />
                  )}
                  <div className="flex gap-2 mt-2">
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-4 py-1 rounded"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditId(null);
                        setEditName("");
                        setEditImage(null);
                        setPreview(null);
                      }}
                      className="bg-gray-400 text-white px-4 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="w-16 h-16 object-cover rounded-full border mb-2"
                  />
                  <span className="text-md font-semibold text-center">
                    {cat.name}
                  </span>
                  {isFarmer && (
                    <div className="flex justify-center gap-2 mt-3">
                      <button
                        onClick={() => handleEditClick(cat)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border rounded-full p-1 shadow-md hover:bg-green-100"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

export default CategoryList;
