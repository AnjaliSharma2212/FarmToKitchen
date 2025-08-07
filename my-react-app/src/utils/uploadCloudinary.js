export const uploadToCloudinary = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "x3nycw8l"); // This must be unsigned!
    // You don't need to send "cloud_name" in formData

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/de6xc8ig8/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    console.log("Cloudinary response:", data); // Add this for debugging

    const url = data.secure_url || data.url;
    if (!url) {
      throw new Error("Upload failed: No image URL in response");
    }
    return url;

    return data.secure_url;
  } catch (err) {
    console.error("Cloudinary Upload Error:", err.message);
    return null;
  }
};
