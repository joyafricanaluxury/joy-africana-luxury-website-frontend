import { useState, useMemo, useEffect } from 'react';
import {
  Link,
  useParams,
  useSearchParams,
  useNavigate,
} from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useStoreBootstrap } from '../context/StoreBootstrapContext';
import { apiFetch, formatNaira, mapProductSummary } from '../services/api';
import './Shop.css';

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', '37', '38', '39', '40', '41'];
const ALL_COLORS = [
  { name: 'Obsidian Black', hex: '#0A0A0A' },
  { name: 'Ivory', hex: '#F5F3EE' },
  { name: 'Bone', hex: '#EAE6DF' },
  { name: 'Pearl', hex: '#F4F2ED' },
  { name: 'Silver', hex: '#C4C7CE' },
  { name: 'Champagne', hex: '#D8CFC2' },
  { name: 'Taupe', hex: '#9E9689' },
];

function Shop({ onQuickAdd }) {
  const { categories: CATEGORIES } = useStoreBootstrap();
  const [liveProducts, setLiveProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategory = slug || searchParams.get('category') || 'all';
  const initialSub = searchParams.get('sub') || 'all';
  const initialSort = searchParams.get('sort') || 'featured';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSubCategory, setSelectedSubCategory] = useState(initialSub);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState(initialSort);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sync when route param or query param changes
  useEffect(() => {
    const nextCat = slug || searchParams.get('category') || 'all';
    const nextSub = searchParams.get('sub') || 'all';
    setSelectedCategory(nextCat);
    setSelectedSubCategory(nextSub);
  }, [slug, searchParams]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCategory);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const params = new URLSearchParams();
    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    if (selectedSubCategory !== 'all') params.set('subCategory', selectedSubCategory);
    if (sortBy === 'price-asc') params.set('sort', 'price_asc');
    else if (sortBy === 'price-desc') params.set('sort', 'price_desc');
    else params.set('sort', 'newest');
    params.set('limit', '50');

    apiFetch(`/api/products?${params.toString()}`)
      .then((res) => {
        if (!cancelled) {
          setLiveProducts((res?.items || []).map(mapProductSummary));
        }
      })
      .catch(() => {
        if (!cancelled) setLiveProducts([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCategory, selectedSubCategory, sortBy]);

  const availableSubCategories = useMemo(() => {
    const raw = activeCategoryObj
      ? activeCategoryObj.subCategories || []
      : CATEGORIES.flatMap((c) => c.subCategories || []);
    return raw.map((sub) =>
      typeof sub === 'string'
        ? { id: sub, name: sub, slug: sub }
        : {
            id: sub.id || sub.slug || sub.name,
            name: sub.name || String(sub.slug || ''),
            slug: sub.slug || sub.name || '',
          }
    );
  }, [activeCategoryObj, CATEGORIES]);

  const activeSubCategoryObj = availableSubCategories.find(
    (s) =>
      s.slug.toLowerCase() === selectedSubCategory.toLowerCase() ||
      s.name.toLowerCase() === selectedSubCategory.toLowerCase()
  );

  const handleCategoryTab = (catSlug) => {
    setSelectedCategory(catSlug);
    setSelectedSubCategory('all');
    if (slug) {
      navigate(catSlug === 'all' ? '/shop' : `/categories/${catSlug}`);
    } else {
      const next = new URLSearchParams(searchParams);
      next.delete('sub');
      if (catSlug === 'all') next.delete('category');
      else next.set('category', catSlug);
      setSearchParams(next);
    }
  };

  const handleSubCategorySelect = (sub) => {
    setSelectedSubCategory(sub);
    const next = new URLSearchParams(searchParams);
    if (sub === 'all') next.delete('sub');
    else next.set('sub', sub);
    setSearchParams(next);
  };

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedSubCategory('all');
    setSelectedSizes([]);
    setSelectedColors([]);
    setMinPrice('');
    setMaxPrice('');
    if (slug) navigate('/shop');
    else setSearchParams({});
  };

  const hasPriceFilter = minPrice !== '' || maxPrice !== '';

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedSubCategory !== 'all' ? 1 : 0) +
    selectedSizes.length +
    selectedColors.length +
    (hasPriceFilter ? 1 : 0);

  const filteredProducts = useMemo(() => {
    let list = liveProducts.filter((product) => {
      if (
        selectedCategory !== 'all' &&
        product.categorySlug !== selectedCategory
      ) {
        return false;
      }

      if (selectedSubCategory !== 'all') {
        const subNeedle = selectedSubCategory.toLowerCase();
        const matchesName = (product.subCategories || []).some(
          (s) => s.toLowerCase() === subNeedle
        );
        const matchesSlug = (product.subCategorySlugs || []).some(
          (s) => s.toLowerCase() === subNeedle
        );
        if (!matchesName && !matchesSlug) {
          return false;
        }
      }

      if (selectedSizes.length > 0) {
        if (
          !product.sizes ||
          !product.sizes.some((s) => selectedSizes.includes(s))
        ) {
          return false;
        }
      }

      if (selectedColors.length > 0) {
        if (
          !product.colors ||
          !product.colors.some((c) => selectedColors.includes(c.name))
        ) {
          return false;
        }
      }

      if (minPrice !== '' && product.price < Number(minPrice)) {
        return false;
      }

      if (maxPrice !== '' && product.price > Number(maxPrice)) {
        return false;
      }

      return true;
    });

    if (sortBy === 'newest') {
      list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    } else if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [
    liveProducts,
    selectedCategory,
    selectedSubCategory,
    selectedSizes,
    selectedColors,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  return (
    <main className="shop-page">
      {/* Collection Banner / Header */}
      <header className="shop-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            {activeCategoryObj ? (
              <>
                <Link to="/categories">Categories</Link>
                <span aria-hidden="true">/</span>
                <span>{activeCategoryObj.name}</span>
              </>
            ) : (
              <span>Shop All</span>
            )}
          </nav>

          <h1 className="shop-title">
            {activeCategoryObj ? activeCategoryObj.name : 'Shop All'}
          </h1>

          <p className="shop-count">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </header>

      {/* Quick Category Tabs */}
      <div className="category-tabs-wrap">
        <div className="container category-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`category-tab ${
              selectedCategory === 'all' ? 'is-active' : ''
            }`}
            onClick={() => handleCategoryTab('all')}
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
              onClick={() => handleCategoryTab(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Secondary Sub-Category Filter Pills (when a category is active) */}
      {activeCategoryObj && (
        <div className="sub-pills-bar">
          <div className="container sub-pills-scroll">
            <button
              type="button"
              className={`sub-pill ${
                selectedSubCategory === 'all' ? 'is-active' : ''
              }`}
              onClick={() => handleSubCategorySelect('all')}
            >
              All {activeCategoryObj.name}
            </button>
            {(activeCategoryObj.subCategories || []).map((sub) => {
              const subName = typeof sub === 'string' ? sub : sub.name;
              const subVal = typeof sub === 'string' ? sub : sub.slug || sub.name;
              const isSelected =
                selectedSubCategory.toLowerCase() === subVal.toLowerCase() ||
                selectedSubCategory.toLowerCase() === subName.toLowerCase();
              return (
                <button
                  key={sub.id || subVal}
                  type="button"
                  className={`sub-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleSubCategorySelect(subVal)}
                >
                  {subName}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Filter & Sort Toolbar */}
      <div className="shop-toolbar-wrap">
        <div className="container shop-toolbar">
          <button
            type="button"
            className="filter-trigger-btn"
            onClick={() => setDrawerOpen(true)}
          >
            <SlidersHorizontal size={15} strokeWidth={1.5} />
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="filter-count-badge">{activeFilterCount}</span>
            )}
          </button>

          <div className="sort-control">
            <label htmlFor="shop-sort" className="sort-label">
              Sort By
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <div className="container active-filters-bar">
          {selectedCategory !== 'all' && (
            <button
              type="button"
              className="filter-chip"
              onClick={() => handleCategoryTab('all')}
            >
              <span>Category: {activeCategoryObj?.name || selectedCategory}</span>
              <X size={12} />
            </button>
          )}
          {selectedSubCategory !== 'all' && (
            <button
              type="button"
              className="filter-chip"
              onClick={() => handleSubCategorySelect('all')}
            >
              <span>
                Sub-Category:{' '}
                {activeSubCategoryObj?.name || selectedSubCategory}
              </span>
              <X size={12} />
            </button>
          )}
          {selectedSizes.map((size) => (
            <button
              key={size}
              type="button"
              className="filter-chip"
              onClick={() => toggleSize(size)}
            >
              <span>Size: {size}</span>
              <X size={12} />
            </button>
          ))}
          {selectedColors.map((color) => (
            <button
              key={color}
              type="button"
              className="filter-chip"
              onClick={() => toggleColor(color)}
            >
              <span>Color: {color}</span>
              <X size={12} />
            </button>
          ))}
          {hasPriceFilter && (
            <button
              type="button"
              className="filter-chip"
              onClick={() => {
                setMinPrice('');
                setMaxPrice('');
              }}
            >
              <span>
                Price:{' '}
                {minPrice !== '' ? formatNaira(minPrice) : '₦0'} &ndash;{' '}
                {maxPrice !== '' ? formatNaira(maxPrice) : 'Any'}
              </span>
              <X size={12} />
            </button>
          )}
          <button
            type="button"
            className="clear-filters-link"
            onClick={resetAllFilters}
          >
            Clear All
          </button>
        </div>
      )}

      {/* Product Grid or Empty State */}
      <section className="shop-grid-section">
        <div className="container">
          {loading ? (
            <div className="shop-empty-state">
              <p className="empty-state-copy">Loading pieces…</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="shop-products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickAdd={onQuickAdd}
                />
              ))}
            </div>
          ) : (
            <div className="shop-empty-state">
              <p className="empty-state-title">
                No pieces match your current selection
              </p>
              <p className="empty-state-copy">
                Try removing a filter or resetting your selection to explore the
                full collection.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={resetAllFilters}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Slide-Out Filter Drawer */}
      <div
        className={`filter-drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />
      <aside
        className={`filter-drawer ${drawerOpen ? 'is-open' : ''}`}
        aria-label="Filter Products"
      >
        <div className="filter-drawer-header">
          <h2 className="filter-drawer-title">Filter</h2>
          <button
            type="button"
            className="filter-close-btn"
            aria-label="Close filter drawer"
            onClick={() => setDrawerOpen(false)}
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="filter-drawer-body">
          {/* Category */}
          <div className="filter-group">
            <h3 className="filter-group-title">Category</h3>
            <div className="filter-options-list">
              <button
                type="button"
                className={`filter-option-btn ${
                  selectedCategory === 'all' ? 'is-selected' : ''
                }`}
                onClick={() => handleCategoryTab('all')}
              >
                All Categories
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-option-btn ${
                    selectedCategory === cat.slug ? 'is-selected' : ''
                  }`}
                  onClick={() => handleCategoryTab(cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-Category */}
          <div className="filter-group">
            <h3 className="filter-group-title">Sub-Category</h3>
            <div className="filter-options-list">
              <button
                type="button"
                className={`filter-option-btn ${
                  selectedSubCategory === 'all' ? 'is-selected' : ''
                }`}
                onClick={() => handleSubCategorySelect('all')}
              >
                All Sub-Categories
              </button>
              {availableSubCategories.map((sub) => {
                const subVal = sub.slug || sub.name;
                const isSelected =
                  selectedSubCategory.toLowerCase() === subVal.toLowerCase() ||
                  selectedSubCategory.toLowerCase() === sub.name.toLowerCase();
                return (
                  <button
                    key={sub.id}
                    type="button"
                    className={`filter-option-btn ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => handleSubCategorySelect(subVal)}
                  >
                    {sub.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size */}
          <div className="filter-group">
            <h3 className="filter-group-title">Size</h3>
            <div className="filter-size-grid">
              {ALL_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`filter-size-btn ${
                    selectedSizes.includes(size) ? 'is-selected' : ''
                  }`}
                  onClick={() => toggleSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="filter-group">
            <h3 className="filter-group-title">Color</h3>
            <div className="filter-color-swatches">
              {ALL_COLORS.map((color) => {
                const isSelected = selectedColors.includes(color.name);
                return (
                  <button
                    key={color.name}
                    type="button"
                    className={`filter-color-swatch ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`Filter by ${color.name}`}
                    aria-pressed={isSelected}
                    onClick={() => toggleColor(color.name)}
                  />
                );
              })}
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <h3 className="filter-group-title">Custom Price Range (₦)</h3>
            <div className="filter-price-inputs">
              <div className="price-input-field">
                <label htmlFor="min-price" className="price-input-label">
                  Min (₦)
                </label>
                <input
                  id="min-price"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="price-input"
                />
              </div>
              <span className="price-range-sep" aria-hidden="true">
                &ndash;
              </span>
              <div className="price-input-field">
                <label htmlFor="max-price" className="price-input-label">
                  Max (₦)
                </label>
                <input
                  id="max-price"
                  type="number"
                  min="0"
                  placeholder="Any"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="price-input"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="filter-drawer-footer">
          <button
            type="button"
            className="btn btn-outline"
            onClick={resetAllFilters}
          >
            Clear All
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setDrawerOpen(false)}
          >
            View Results ({filteredProducts.length})
          </button>
        </div>
      </aside>
    </main>
  );
}

export default Shop;
