// src/features/category/categoryService.js
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../../services/firebase";

// Add new category
export const addCategory = createAsyncThunk(
  "category/add",
  async ({ name, image }, thunkAPI) => {
    try {
      // 1. Upload image to Firebase Storage
      const imageRef = ref(storage, `categories/${Date.now()}-${image.name}`);
      await uploadBytes(imageRef, image);

      // 2. Get download URL
      const imageUrl = await getDownloadURL(imageRef);

      // 3. Save to Firestore
      const docRef = await addDoc(collection(db, "categories"), {
        name,
        imageUrl,
        createdAt: Timestamp.now(),
      });

      return { id: docRef.id, name, imageUrl };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

// Fetch all categories
export const getCategories = async () => {
  const snapshot = await getDocs(collection(db, "categories"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};
