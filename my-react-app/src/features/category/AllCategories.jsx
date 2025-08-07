import { useSelector } from "react-redux";
import CategoryList from "./Category";

const AllCategoriesPage = ({ selectedCategory, onCategorySelect }) => {
  const { role } = useSelector((state) => state.auth);

  return (
    <CategoryList
      role={role}
      selectedCategory={selectedCategory}
      onCategorySelect={onCategorySelect}
    />
  );
};
export default AllCategoriesPage;
