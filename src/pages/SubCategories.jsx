import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, SUB_CATEGORIES } from "../data/products";
import "./SubCategories.css";

function SubCategories() {
  const [activeAnchor, setActiveAnchor] = useState("all");

  const handleAnchorClick = (slug) => {
    setActiveAnchor(slug);
    if (slug === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(`subcat-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="subcats-page">
      {/* Minimalist Editorial Page Header */}
      <header className="subcats-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/categories">Categories</Link>
            <span aria-hidden="true">/</span>
            <span>Sub-Categories</span>
          </nav>

          <h1 className="subcats-title">Curated Sub-Categories</h1>
          <p className="subcats-subcopy">
            Explore every Joy Africana Luxury collection organized by
            silhouette, heel height, finish, and styling purpose.
          </p>

          {/* Quick-Jump Category Anchor Strip */}
          <div className="subcats-anchor-strip">
            <button
              type="button"
              className={`subcats-anchor-pill ${
                activeAnchor === "all" ? "is-active" : ""
              }`}
              onClick={() => handleAnchorClick("all")}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`subcats-anchor-pill ${
                  activeAnchor === cat.slug ? "is-active" : ""
                }`}
                onClick={() => handleAnchorClick(cat.slug)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Grouped Category Sections */}
      <div className="subcats-sections">
        {CATEGORIES.map((category) => {
          const items = SUB_CATEGORIES.filter(
            (sub) => sub.parentCategorySlug === category.slug,
          );

          return (
            <section
              key={category.id}
              id={`subcat-${category.slug}`}
              className="subcats-section"
            >
              <div className="container">
                <div className="subcats-section-header">
                  <div>
                    <h2 className="subcats-section-title">{category.name}</h2>
                    <span className="subcats-section-count">
                      {items.length} Sub-Categories
                    </span>
                  </div>
                  <Link
                    to={`/shop?category=${category.slug}`}
                    className="subcats-view-all"
                  >
                    <span>View All {category.name}</span>
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </Link>
                </div>

                <div className="subcats-grid">
                  {items.map((sub) => (
                    <Link
                      key={sub.id}
                      to={`/shop?category=${sub.parentCategorySlug}&sub=${encodeURIComponent(
                        sub.name,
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
                          <h3 className="subcat-name">{sub.name}</h3>
                          <p className="subcat-parent-label">
                            {sub.parentCategory}
                          </p>
                          <span
                            className="subcat-hairline"
                            aria-hidden="true"
                          />
                          <span className="subcat-explore">Explore</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}

export default SubCategories;
