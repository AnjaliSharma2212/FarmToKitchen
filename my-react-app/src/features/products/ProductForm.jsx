import { useDispatch, useSelector } from "react-redux";
import { addProduct, fetchProducts } from "./productSlice";
import { fetchCategories } from "../category/categorySlice";
import { showToast } from "../toast/toastSlice";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/de6xc8ig8/image/upload";
const UPLOAD_PRESET = "x3nycw8l";

const ProductForm = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    farmName: "",
    farmLocation: "",
    categoryId: "",
    lat: "",
    lng: "",
  });

  const [uploading, setUploading] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { categories } = useSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleImageUpload = async (file) => {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await axios.post(CLOUDINARY_URL, formData);
      setForm((prev) => ({ ...prev, image: res.data.secure_url }));
    } catch (err) {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (uploading) {
      toast.warning("Please wait for image to finish uploading.");
      return;
    }

    if (!form.name || !form.description || !form.price || !form.image) {
      toast.error("All fields are required including image.");
      return;
    }

    const productWithFarmer = {
      ...form,
      farmerId: user.uid,
      createdAt: new Date().toISOString(),
    };
    try {
      await dispatch(addProduct(productWithFarmer));
      dispatch(showToast("Product added successfully!"));
      dispatch(fetchProducts());

      setForm({
        name: "",
        description: "",
        price: "",
        image: "",
        farmName: "",
        farmLocation: "",
        categoryId: "",
        lat: "",
        lng: "",
      });
    } catch (err) {
      dispatch(showToast("Failed to add product"));
    }
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      dispatch(showToast("Geolocation is not supported"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setForm((prev) => ({ ...prev, lat, lng }));

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
          );
          const data = await res.json();
          const address = data.display_name;
          setForm((prev) => ({ ...prev, farmLocation: address }));
          dispatch(showToast("Location captured"));
        } catch (error) {
          toast.error("Failed to get address, using coordinates");
          setForm((prev) => ({
            ...prev,
            farmLocation: `${lat}, ${lng}`,
          }));
        }
      },
      () => toast.error("Location permission denied")
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto p-6 bg-white rounded shadow space-y-4"
    >
      <h2 className="text-2xl font-semibold text-center mb-4">Add Product</h2>

      <input
        className="w-full border rounded px-4 py-2"
        placeholder="Product Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <textarea
        className="w-full border rounded px-4 py-2"
        placeholder="Description"
        rows={3}
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input
        type="number"
        className="w-full border rounded px-4 py-2"
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <input
        className="w-full border rounded px-4 py-2"
        placeholder="Farm Name"
        value={form.farmName}
        onChange={(e) => setForm({ ...form, farmName: e.target.value })}
      />

      <div className="flex gap-2">
        <input
          className="flex-1 border rounded px-4 py-2"
          placeholder="Farm Location"
          value={form.farmLocation}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, farmLocation: e.target.value }))
          }
        />
        <button
          type="button"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={getLocation}
        >
          Get Location
        </button>
      </div>

      <select
        className="w-full border rounded px-4 py-2"
        value={form.categoryId}
        onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
      >
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <input
        type="file"
        className="w-full border rounded px-4 py-2"
        accept="image/*"
        onChange={(e) => handleImageUpload(e.target.files[0])}
      />
      {uploading && (
        <p className="text-yellow-500 text-sm">Uploading image...</p>
      )}
      {form.image && (
        <img
          src={form.image}
          alt="Preview"
          className="w-32 h-32 object-cover rounded border"
        />
      )}

      {form.lat && form.lng && (
        <iframe
          title="location-map"
          src={`https://maps.google.com/maps?q=${form.lat},${form.lng}&z=15&output=embed`}
          className="w-full h-48 rounded border"
        ></iframe>
      )}

      <button
        type="submit"
        disabled={uploading}
        className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        {uploading ? "Uploading..." : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;
