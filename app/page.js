import ReservationForm from "./ReservationForm";

export default function Home() {
  return (
    <>
      <header>
        <div className="nav">
          <div className="brand">Café <span>Marlow</span></div>
          <div className="nav-links">
            <ul>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#hours">Hours</a></li>
              <li><a href="#reserve">Reserve</a></li>
            </ul>
            <a href="#reserve" className="reserve-btn">Reserve a Table</a>
          </div>
          <button className="menu-toggle" aria-label="Menu">&#9776;</button>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <div className="eyebrow">Downtown Iowa City</div>
            <h1>Coffee in the morning. <em>Wine</em> by the evening.</h1>
            <p className="lede">
              Café Marlow is a neighborhood spot for slow breakfasts, easy
              lunches, and dinners that run a little later than planned.
              Patio seating, full bar, open every day.
            </p>
            <div className="hero-ctas">
              <a href="#menu" className="btn-primary">View Menu</a>
              <a href="#reserve" className="btn-ghost">Reserve a Table</a>
            </div>
          </div>
          <div className="chalkboard">
            <div className="chalk-title">Today&rsquo;s Specials</div>
            <div className="chalk-row"><span>Brown butter gnocchi</span><span>$19</span></div>
            <div className="chalk-row"><span>Roasted squash soup</span><span>$9</span></div>
            <div className="chalk-row"><span>House red, glass</span><span>$11</span></div>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="wrap">
          <span>Locally Roasted Coffee</span>
          <span>Open 7 Days</span>
          <span>Patio Seating</span>
          <span>Full Bar</span>
        </div>
      </div>

      <section id="menu">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">The Menu</div>
            <h2>A little of everything, done properly</h2>
            <p className="menu-tabs-note">A sample of the full menu — breakfast served until 2pm daily.</p>
          </div>
          <div className="menu-grid">
            <div className="menu-cat">
              <h3>Breakfast</h3>
              <div className="cat-sub">Served until 2pm</div>
              <div className="menu-item">
                <div><span className="name">Marlow Breakfast</span><span className="desc">Two eggs, herb potatoes, sourdough toast</span></div>
                <span className="price">$14</span>
              </div>
              <div className="menu-item">
                <div><span className="name">Ricotta Pancakes</span><span className="desc">Whipped honey butter, seasonal fruit</span></div>
                <span className="price">$13</span>
              </div>
              <div className="menu-item">
                <div><span className="name">Avocado Toast</span><span className="desc">Chili oil, soft egg, sourdough</span></div>
                <span className="price">$12</span>
              </div>
            </div>
            <div className="menu-cat">
              <h3>Dinner</h3>
              <div className="cat-sub">From 5pm</div>
              <div className="menu-item">
                <div><span className="name">Brown Butter Gnocchi</span><span className="desc">Sage, parmesan, toasted walnut</span></div>
                <span className="price">$19</span>
              </div>
              <div className="menu-item">
                <div><span className="name">Pan-Seared Trout</span><span className="desc">Charred lemon, herb butter, greens</span></div>
                <span className="price">$24</span>
              </div>
              <div className="menu-item">
                <div><span className="name">Roasted Squash Soup</span><span className="desc">Brown butter, sourdough crouton</span></div>
                <span className="price">$9</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="gallery-section">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">The Space</div>
            <h2>A look inside</h2>
            <p>Real photos of the dining room, patio, and plates go here once you&rsquo;re live — placeholder layout shown below.</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item">Dining Room</div>
            <div className="gallery-item">Patio</div>
            <div className="gallery-item">Coffee Bar</div>
            <div className="gallery-item">Small Plates</div>
            <div className="gallery-item">Wine Wall</div>
            <div className="gallery-item">Sunday Brunch</div>
            <div className="gallery-item">Evening Service</div>
            <div className="gallery-item">Bar Seating</div>
          </div>
        </div>
      </section>

      <section id="hours">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Visit Us</div>
            <h2>Hours &amp; location</h2>
          </div>
          <div className="hours-grid">
            <div className="hours-list">
              <div className="hours-row"><span className="day">Monday – Thursday</span><span className="time">7am – 9pm</span></div>
              <div className="hours-row"><span className="day">Friday – Saturday</span><span className="time">7am – 11pm</span></div>
              <div className="hours-row"><span className="day">Sunday</span><span className="time">8am – 3pm (Brunch)</span></div>
              <div className="hours-row"><span className="day">Address</span><span className="time">214 E Market St, Iowa City, IA</span></div>
              <div className="hours-row"><span className="day">Phone</span><span className="time">(319) 555-0187</span></div>
            </div>
            <div className="map-box"><span>Map embed placeholder — 214 E Market St</span></div>
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="wrap">
          <div className="quote-mark">&#8220;</div>
          <blockquote>Our new Sunday morning spot. The brunch menu changes just enough to keep it interesting and the patio in the fall is unbeatable.</blockquote>
          <div className="testimonial-attr">— Placeholder Testimonial, Iowa City Regular</div>
        </div>
      </section>

      <section id="reserve" className="reserve-section">
        <div className="wrap reserve-grid">
          <div>
            <div className="section-head">
              <div className="eyebrow">Reserve</div>
              <h2>Book a table</h2>
              <p>For parties of 6 or more, please call directly at (319) 555-0187.</p>
            </div>
          </div>
          <ReservationForm />
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand">Café Marlow</div>
            <div className="footer-areas">
              <div className="label">Location</div>
              214 E Market St · Iowa City, IA
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 Café Marlow. Demo site — not a real business.</span>
            <span>Open 7 Days · Patio &amp; Full Bar</span>
          </div>
        </div>
      </footer>

      <div className="sticky-reserve">
        <a href="#reserve">Reserve a Table</a>
      </div>
    </>
  );
}
