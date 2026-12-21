import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import { useStoreBootstrap } from '../context/StoreBootstrapContext';
import { apiFetch, mapProductSummary } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Search.css';

function Search() {
  const { categories: CATEGORIES } = useStoreBootstrap();
  const [results, setResults] = useState([]);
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

  useEffect(() => {
    const t = setTimeout(() => {
      const params = new URLSearchParams();
      if (query.trim()) params.set('search', query.trim());
      if (selectedCategory !== 'all') params.set('category', selectedCategory);
      if (selectedSubCategory !== 'all') params.set('subCategory', selectedSubCategory);
      if (sortBy === 'price-asc') params.set('sort', 'price_asc');
      else if (sortBy === 'price-desc') params.set('sort', 'price_desc');
      else params.set('sort', 'newest');
      params.set('limit', '50');

      apiFetch(`/api/products?${params.toString()}`)
        .then((res) => {
          setResults((res?.items || []).map(mapProductSummary));
        })
        .catch(() => {
          setResults([]);
        });
    }, 200);
    return () => clearTimeout(t);
  }, [query, selectedCategory, selectedSubCategory, sortBy]);

  const [curatedFavorites, setCuratedFavorites] = useState([]);

  useEffect(() => {
    let cancelled = false;
    apiFetch('/api/products?featured=true&limit=4')
      .then((res) => {
        if (!cancelled) {
          setCuratedFavorites((res?.items || []).map(mapProductSummary));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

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
            {(activeCategoryObj.subCategories || []).map((sub) => {
              const subName = typeof sub === 'string' ? sub : sub.name;
              const subVal = typeof sub === 'string' ? sub : sub.slug || sub.name;
              const isSelected =
                selectedSubCategory === subVal || selectedSubCategory === subName;
              return (
                <button
                  key={sub.id || subVal}
                  type="button"
                  className={`sub-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedSubCategory(subVal)}
                >
                  {subName}
                </button>
              );
            })}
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
