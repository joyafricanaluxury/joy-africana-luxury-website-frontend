import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, SUB_CATEGORIES } from '../data/products';
import './CategoryDetail.css';

function CategoryDetail() {
  const { slug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return (
      <main className="cat-detail-page">
        <div className="container cat-not-found">
          <span className="label-uppercase" style={{ color: 'var(--ink-gray)' }}>
            Collection Not Found
          </span>
          <h1 className="cat-detail-title" style={{ marginTop: '12px' }}>
            We couldn&apos;t find that collection
          </h1>
          <p className="cat-detail-subcopy" style={{ marginBottom: '28px' }}>
            Explore our five signature luxury pillars to find what you&apos;re
            looking for.
          </p>
          <Link to="/categories" className="btn btn-primary">
            Back to Categories
          </Link>
        </div>
      </main>
    );
  }

  const subCategories = SUB_CATEGORIES.filter(
    (sub) => sub.parentCategorySlug === category.slug
  );

  return (
    <main className="cat-detail-page">
      {/* Editorial Page Header */}
      <header className="cat-detail-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/categories">Categories</Link>
            <span aria-hidden="true">/</span>
            <span>{category.name}</span>
          </nav>

          <h1 className="cat-detail-title">{category.name}</h1>
          <p className="cat-detail-subcopy">{category.description}</p>

          <div className="cat-detail-cta-wrap">
            <Link
              to={`/shop?category=${category.slug}`}
              className="btn btn-outline"
            >
              Shop All {category.name}
            </Link>
          </div>
        </div>
      </header>

      {/* Sub-Category Portrait Overlay Grid */}
      <section className="cat-detail-showcase">
        <div className="container">
          <div className="cat-detail-grid">
            {subCategories.map((sub) => (
              <Link
                key={sub.id}
                to={`/shop?category=${sub.parentCategorySlug}&sub=${encodeURIComponent(
                  sub.name
                )}`}
                className="subcat-card"
              >
                <div className="subcat-media">
                  <img
                    src={sub.image}
                    alt={`${sub.name} — ${sub.parentCategory}`}
                    className="subcat-image"
                    loading="lazy"
                  />
                  <div className="subcat-overlay">
                    <h2 className="subcat-name">{sub.name}</h2>
                    <p className="subcat-parent-only">{sub.parentCategory}</p>
                    <span className="subcat-hairline" aria-hidden="true" />
                    <span className="subcat-explore">Explore</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default CategoryDetail;
