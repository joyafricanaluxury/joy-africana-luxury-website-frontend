import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiFetch, resolveImageUrl } from '../services/api';
import './CategoryDetail.css';

function CategoryDetail() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    apiFetch(`/api/categories/${slug}`)
      .then((res) => {
        if (cancelled) return;
        if (res?.category) {
          setCategory({
            ...res.category,
            image: resolveImageUrl(res.category.imageUrl),
          });
          setSubCategories(
            (res.category.subCategories || []).map((s) => ({
              ...s,
              image: resolveImageUrl(s.imageUrl),
            }))
          );
        } else {
          setCategory(null);
        }
      })
      .catch(() => {
        if (!cancelled) setCategory(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="cat-detail-page">
        <div className="container cat-not-found">
          <p className="cat-detail-subcopy">Loading collection…</p>
        </div>
      </main>
    );
  }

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
            {subCategories.length === 0 ? (
              <p
                style={{
                  gridColumn: '1 / -1',
                  textAlign: 'center',
                  color: '#634D66',
                  fontSize: '14px',
                  padding: '48px 16px',
                }}
              >
                No sub-categories available in {category.name} yet.
              </p>
            ) : (
              subCategories.map((sub) => (
                <Link
                  key={sub.id}
                  to={`/shop?category=${category.slug}&sub=${encodeURIComponent(
                    sub.slug || sub.name
                  )}`}
                  className="subcat-card"
                >
                  <div className="subcat-media">
                    <img
                      src={sub.image}
                      alt={`${sub.name} — ${category.name}`}
                      className="subcat-image"
                      loading="lazy"
                    />
                    <div className="subcat-overlay">
                      <h2 className="subcat-name">{sub.name}</h2>
                      <p className="subcat-parent-only">{category.name}</p>
                      <span className="subcat-hairline" aria-hidden="true" />
                      <span className="subcat-explore">Explore</span>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default CategoryDetail;
