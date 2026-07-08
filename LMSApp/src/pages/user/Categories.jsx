import { useEffect, useState } from "react";
import { getAllCategories } from "../../services/categoryService";
import "./Categories.css";

function Categories() {

  const [categories, setCategories] = useState([]);

  const loadCategories = async () => {
    try {

      const response = await getAllCategories();

      setCategories(response.data);

    } catch (error) {

      console.error(error);

    }
  };


  useEffect(() => {
    loadCategories();
  }, []);


  return (
    <section className="categories-page">

      <h1>Library Categories</h1>

      <p>
        Every shelf opens the door to a different world.
      </p>
      


      <div className="category-grid">

        {categories.map((category) => (

          <div 
            className="category-card" 
            key={category.categoryId}
          >

            <h2>{category.categoryName}</h2>

          </div>

        ))}

      </div>


    </section>
  );
}

export default Categories;