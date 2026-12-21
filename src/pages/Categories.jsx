import { Link } from 'react-router-dom';
import { useStoreBootstrap } from '../context/StoreBootstrapContext';
import './Categories.css';

function Categories() {
  const { categories, loading } = useStoreBootstrap();
  return (
    <main className="categories-page">
      {/* Minimalist Editorial Header */}
      <header className="categories-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Categories</span>
          </nav>

          <h1 className="categories-title">The Collections</h1>
          <p className="categories-subcopy">
            Five curated pillars of feminine luxury—from fluid eveningwear and
            architectural heels to structured leather, luminous jewelry, and
            invisible-hold styling essentials.
          </p>
        </div>
      </header>

      {/* Portrait Category Showcase Grid */}
      <section className="categories-showcase">
        <div className="container">
          <div className="collections-grid">
            {!loading && categories.length === 0 ? (
              <p
                style={{
                  color: '#634D66',
                  fontSize: '14px',
                  textAlign: 'center',
                  gridColumn: '1 / -1',
                  padding: '48px 16px',
                }}
              >
                No collections published yet. Check back soon.
              </p>
            ) : (
              categories.map((category) => {
                const pieceCount = category.productCount ?? 0;

                return (
                <Link
                  key={category.id}
                  to={`/categories/${category.slug}`}
                  className="collection-card"
                >
                  <div className="collection-media">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="collection-image"
                      loading="lazy"
                    />
                    <div className="collection-overlay">
                      <span className="collection-count">
                        {pieceCount} {pieceCount === 1 ? 'PIECE' : 'PIECES'}
                      </span>
                      <h2 className="collection-name">{category.name}</h2>
                      {category.description && (
                        <p className="collection-desc">{category.description}</p>
                      )}
                      <span className="collection-cta">Explore Collection</span>
                    </div>
                  </div>
                </Link>
              );
            })
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Categories;
