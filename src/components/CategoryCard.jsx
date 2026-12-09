import { Link } from 'react-router-dom';
import './CategoryCard.css';

function CategoryCard({ category }) {
  return (
    <Link to={`/shop?category=${category.slug}`} className="category-card">
      <div className="category-media">
        <img
          src={category.image}
          alt={category.name}
          className="category-image"
          loading="lazy"
        />
        <div className="category-overlay">
          <span className="category-explore">Explore</span>
          <span className="category-hairline" aria-hidden="true" />
          <h3 className="category-title">{category.name}</h3>
        </div>
      </div>
    </Link>
  );
}

export default CategoryCard;
