import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCategory } from "../../features/category/categorySlice";
import { toast } from "react-toastify";

const AddCategoryForm = () => {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.category);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !image) {
      toast.error("Please provide a name and image");
      return;
    }

    dispatch(addCategory({ name, image }))
      .unwrap()
      .then(() => {
        toast.success("Category added!");
        setName("");
        setImage(null);
        setPreview(null);
      })
      .catch((err) => {
        toast.error("Error: " + err);
      });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-4 bg-white rounded-xl shadow-md space-y-4"
    >
      <h2 className="text-xl font-semibold text-center">Add Category</h2>

      <input
        type="text"
        placeholder="Category Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-3 py-2 border rounded"
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="w-full"
      />

      {preview && (
        <img
          src={preview}
          alt="Preview"
          className="w-full h-40 object-cover rounded border"
        />
      )}

      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
      >
        {loading ? "Adding..." : "Add Category"}
      </button>
    </form>
  );
};

export default AddCategoryForm;
