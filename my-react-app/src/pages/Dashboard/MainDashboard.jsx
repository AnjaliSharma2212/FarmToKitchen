import { useSelector } from "react-redux";
import AllCategoriesPage from "../../features/category/AllCategories";

import ProductList from "../../features/products/ProductList";
import { useState } from "react";
const MainDashboard = () => {
  const user = useSelector((state) => state.auth);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  if (!user) {
    setShowLoginPrompt(true);
    return;
  }

  return (
    <div>
      <div className="flex overflow-x-auto space-x-4 p-4 overflow-y-scroll hide-scrollbar h-64">
        <AllCategoriesPage
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />
      </div>
      <ProductList
        role="consumer"
        selectedCategory={selectedCategory}
        showLoginPrompt={showLoginPrompt}
        setShowLoginPrompt={setShowLoginPrompt}
      />
    </div>
  );
};

export default MainDashboard;
