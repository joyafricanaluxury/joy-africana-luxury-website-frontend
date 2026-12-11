import { Link } from 'react-router-dom';
import './About.css';

function About() {
  return (
    <main className="about-page">
      {/* 1. Editorial Header & Breadcrumb */}
      <header className="about-header">
        <div className="container about-header-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>About Us</span>
          </nav>
          <span className="about-eyebrow">Joy Africana Luxury</span>
          <h1 className="about-title">Our Story</h1>
          <p className="about-sublead">
            Every beautiful story has a beginning, and ours started with a dream.
          </p>
        </div>
      </header>

      {/* 2. Two-Column Editorial Story Layout */}
      <section className="container about-story-section">
        <div className="about-layout">
          {/* Left Column (Sticky on Desktop) */}
          <aside className="about-sticky-col">
            <div className="about-portrait-frame">
              <img
                src="/founder.webp"
                alt="Founder of Joy Africana Luxury"
                className="about-portrait-img"
              />
            </div>

            <div className="about-flagship-card">
              <span className="about-flagship-eyebrow">Flagship Boutique</span>
              <h2 className="about-flagship-title">
                Opened 27th February 2026
              </h2>
              <p className="about-flagship-addr">
                Mercigold Plaza, opposite Jedo Housing Estate, Lugbe, Airport
                Road, Abuja, Nigeria
              </p>
            </div>
          </aside>

          {/* Right Column: The Founder's Story */}
          <article className="about-narrative">
            <p>
              Joy Africana Luxury was not built in a day. It started with a
              young lady who had a dream, a passion for fashion and a
              determination to create something of her own, even when she
              didn&rsquo;t have everything figured out.
            </p>
            <p>
              My journey into business began while I was still a student at
              Ambrose Alli University, Ekpoma, where I studied Biochemistry. At a
              time when many people were focused solely on school and what came
              after graduation, I was already nurturing a dream beyond the
              classroom. I had a love for fashion, and somewhere in my heart, I
              knew I wanted to build something of my own.
            </p>
            <p>
              What started as a small dream gradually became a business. I began
              my fashion journey in Ekpoma, taking each step as it came,
              learning the business, understanding my customers and finding my
              feet in an industry I was passionate about. It wasn&rsquo;t always
              easy, but I was willing to learn, grow and keep going.
            </p>
            <p>
              As time went on, the little dream began to take shape. I
              eventually established a physical walk-in store in Ekpoma, and what
              once existed only as an idea was becoming something real. There
              were lessons, sacrifices, difficult decisions and moments when
              things didn&rsquo;t go exactly as planned. But through it all, I
              kept showing up.
            </p>
            <p>
              I eventually graduated with my degree in Biochemistry. However, my
              story didn&rsquo;t end with graduation. I remained in Ekpoma for a
              while because of the business I had worked so hard to build. I had
              invested so much of myself into it, and I wasn&rsquo;t ready to
              walk away from something I had nurtured from the ground up.
            </p>

            <h2 className="about-chapter-heading">
              Then Came Another Chapter: Abuja
            </h2>
            <p>
              In 2024, I moved to Abuja with bigger dreams and a heart full of
              hope. It was another beginning, and starting afresh in a new city
              came with its own challenges. I had to adjust, rebuild, find my
              audience and work towards creating the kind of brand I had always
              envisioned. It wasn&rsquo;t a smooth journey, but I knew that
              growth would require courage.
            </p>
            <p>
              Little by little, things began to come together. From taking small
              steps to creating a space where customers could experience the
              brand, every milestone meant something to me. There were days of
              uncertainty, days of excitement and days when I had to remind
              myself why I started in the first place.
            </p>
            <p>
              And then, on 27th February 2026, another dream became reality. Joy
              Africana Luxury officially opened its doors at Mercigold Plaza,
              Lugbe, Abuja.
            </p>
            <p>
              That day meant more than opening a shop. It represented years of
              hard work, faith, persistence, lessons and sacrifices. It was a
              reminder that the little dream I started as a student had grown
              into something I could proudly call my own.
            </p>

            <h2 className="about-chapter-heading">
              More Than a Fashion Boutique
            </h2>
            <p>
              Today, Joy Africana Luxury is more than just a fashion boutique.
              It is a brand built around style, confidence, femininity and the
              joy of looking and feeling beautiful. From carefully selected
              dresses and two-piece sets to bags, heels, accessories and other
              fashion essentials, our goal is to bring beautiful, stylish and
              exciting fashion pieces closer to our queens.
            </p>
            <p>
              We are still growing, still learning and still dreaming bigger.
              Every customer, every order, every visit to our store and every
              kind word of encouragement has become part of our story. To
              everyone who has supported us from our early days in Ekpoma to our
              journey here in Abuja, thank you. You are part of the reason this
              dream continues to grow.
            </p>
            <p>
              When I look back, I don&rsquo;t just see a business. I see a young
              student who dared to start, a graduate who chose to keep building,
              a young entrepreneur who moved cities and started again, and a dream
              that refused to die.
            </p>
            <p className="about-closing-line">
              And this is still only the beginning.
            </p>
          </article>
        </div>
      </section>

      {/* 3. Journey Milestones Strip */}
      <section className="about-milestones">
        <div className="container milestones-grid">
          <div className="milestone-item">
            <h3>AAU Ekpoma</h3>
            <p>
              Started from a student passion while studying Biochemistry and
              opened the first walk-in store.
            </p>
          </div>
          <div className="milestone-item">
            <h3>Biochemistry Graduate</h3>
            <p>
              Completed a degree in Biochemistry while continuing to nurture and
              grow the boutique.
            </p>
          </div>
          <div className="milestone-item">
            <h3>2024 Abuja Move</h3>
            <p>
              Relocated to Abuja with renewed vision to rebuild and expand the
              brand.
            </p>
          </div>
          <div className="milestone-item">
            <h3>Feb 27, 2026</h3>
            <p>
              Officially opened the flagship store at Mercigold Plaza, Lugbe,
              Abuja.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
