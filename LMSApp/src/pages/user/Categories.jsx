import Navbar from "../../components/Navbar";
import "./Categories.css";

function Categories() {
  const categories = [
    "Classics",
    "History",
    "Science",
    "Technology",
    "Fiction",
    "Mystery",
    "Romance",
    "Biography"
  ];

  return (
    <>

      <section className="categories-page">

        <h1>Library Categories</h1>

        <p>
          Every shelf opens the door to a different world.
        </p>

        <div className="category-grid">

          {categories.map((category) => (
            <div className="category-card" key={category}>
              <h2>{category}</h2>
            </div>
          ))}

        </div>

      </section>
    </>
  );
}

export default Categories;