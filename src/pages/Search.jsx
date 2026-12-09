import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Search.css';

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleQueryChange = (val) => {
    setQuery(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) next.set('q', val);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const clearSearch = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedSubCategory('all');
    setSearchParams({});
  };

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCategory);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list = PRODUCTS.filter((product) => {
      if (
        selectedCategory !== 'all' &&
        product.categorySlug !== selectedCategory
      ) {
        return false;
      }

      if (
        selectedSubCategory !== 'all' &&
        (!product.subCategories ||
          !product.subCategories.includes(selectedSubCategory))
      ) {
        return false;
      }

      if (!q) return true;

      const inName = product.name.toLowerCase().includes(q);
      const inCategory = product.category.toLowerCase().includes(q);
      const inSubs = product.subCategories?.some((s) =>
        s.toLowerCase().includes(q)
      );
      const inDesc = product.description?.toLowerCase().includes(q);
      const inColors = product.colors?.some((c) =>
        c.name.toLowerCase().includes(q)
      );

      return inName || inCategory || inSubs || inDesc || inColors;
    });

    if (sortBy === 'newest') {
      list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    } else if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [query, selectedCategory, selectedSubCategory, sortBy]);

  const curatedFavorites = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <main className="search-page">
      {/* Search Input Hero */}
      <header className="search-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Search</span>
          </nav>

          <h1 className="search-title">Search the Collection</h1>

          <div className="search-input-box">
            <SearchIcon size={18} strokeWidth={1.4} className="search-box-icon" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search dresses, heels, mini bags, body glue..."
              aria-label="Search products"
              className="search-hero-input"
            />
            {query && (
              <button
                type="button"
                className="search-clear-btn"
                aria-label="Clear search"
                onClick={clearSearch}
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            )}
          </div>

          <p className="search-match-count">
            {results.length} {results.length === 1 ? 'piece' : 'pieces'} found
            {query.trim() ? ` for "${query.trim()}"` : ''}
          </p>
        </div>
      </header>

      {/* Filter & Sort Bar */}
      <div className="search-controls-wrap">
        <div className="container search-controls">
          <div className="search-cat-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`category-tab ${
                selectedCategory === 'all' ? 'is-active' : ''
              }`}
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSubCategory('all');
              }}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.slug}
                className={`category-tab ${
                  selectedCategory === cat.slug ? 'is-active' : ''
                }`}
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setSelectedSubCategory('all');
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="sort-control">
            <label htmlFor="search-sort" className="sort-label">
              Sort By
            </label>
            <select
              id="search-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="relevance">Relevance</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contextual Sub-Category Pills */}
      {activeCategoryObj && (
        <div className="sub-pills-bar">
          <div className="container sub-pills-scroll">
            <button
              type="button"
              className={`sub-pill ${
                selectedSubCategory === 'all' ? 'is-active' : ''
              }`}
              onClick={() => setSelectedSubCategory('all')}
            >
              All {activeCategoryObj.name}
            </button>
            {activeCategoryObj.subCategories.map((sub) => (
              <button
                key={sub}
                type="button"
                className={`sub-pill ${
                  selectedSubCategory === sub ? 'is-active' : ''
                }`}
                onClick={() => setSelectedSubCategory(sub)}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Grid or Graceful No-Results State */}
      <section className="search-results-section">
        <div className="container">
          {results.length > 0 ? (
            <div className="shop-products-grid">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="search-empty-wrap">
              <div className="shop-empty-state">
                <p className="empty-state-title">
                  No pieces matched your search
                </p>
                <p className="empty-state-copy">
                  Try another keyword or explore our curated favorites below.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={clearSearch}
                >
                  Clear Search
                </button>
              </div>

              <div className="curated-favorites">
                <div className="section-header">
                  <span className="label-uppercase">Explore</span>
                  <h2>Curated Favorites</h2>
                </div>
                <div className="shop-products-grid">
                  {curatedFavorites.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Search;
