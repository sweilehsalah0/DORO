export const homeMarkup = String.raw`
  <div class="ambient ambient-a"></div><div class="ambient ambient-b"></div>
  <header class="site-header" id="top">
    <a class="brand" href="#top" aria-label="DORO home">
      <span class="brand-mark"><img src="الأصول/رمز_دورو.svg" alt=""></span>
      <span class="brand-name">DORO<span>.</span></span>
    </a>
    <nav class="main-nav" aria-label="Main navigation">
      <a class="active" href="#explore">Explore</a>
      <a href="#categories">Categories</a>
      <a href="#how-it-works">How it works</a>
      <a href="#business">For businesses</a>
    </nav>
    <div class="header-actions">
      <button class="language-button" type="button" data-language-toggle aria-label="Change language">EN <span>⌄</span></button>
      <a class="login-link" href="/login">Sign in</a>
      <a class="button button-primary button-small" href="#explore">Explore DORO <span class="arrow">↗</span></a>
    </div>
    <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
  </header>

  <main>
    <section class="hero shell" id="explore">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-pulse"></span> YOUR CITY, OPENED UP</div>
        <h1>Find your <span class="gradient-text">next favorite</span> place.</h1>
        <p class="hero-lede">Great places are closer than you think. Discover local spots, hidden gems and offers worth stepping out for.</p>
        <div class="search-panel" role="search">
          <label class="search-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>
            <input id="searchInput" type="search" placeholder="Restaurants, coffee, stores…" aria-label="Search places and categories">
          </label>
          <span class="search-divider"></span>
          <button class="location-control" id="locationButton" type="button">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>
            <span><small>NEAR</small><strong id="locationLabel">Your location</strong></span>
          </button>
          <button class="search-submit" id="searchButton" type="button" aria-label="Search"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
        </div>
        <div class="hero-links">
          <a class="button button-primary" href="#places">Explore nearby <span class="arrow">↗</span></a>
          <a class="text-link" href="#how-it-works">See how DORO works <span>→</span></a>
        </div>
        <div class="hero-proof">
          <div class="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div>
          <div><strong>Discover more. Wander better.</strong><small>One place to find what’s around you.</small></div>
        </div>
      </div>

      <div class="hero-visual" aria-label="Abstract DORO discovery artwork">
        <div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div>
        <div class="visual-glow"></div>
        <img class="hero-art" src="الأصول/الشكل_البصري_الرئيسي.png" alt="Iridescent glass-like abstract sculpture in violet, blue and cyan">
        <div class="float-card float-discovery">
          <div class="float-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg></div>
          <div><small>RIGHT AROUND YOU</small><strong>12 places to discover</strong><span>Within 1.2 km</span></div>
          <span class="live-dot"></span>
        </div>
        <div class="float-card float-offer">
          <div class="offer-spark">✦</div>
          <div><small>FRESH FIND</small><strong>A little treat nearby</strong><span>New offer just dropped</span></div>
          <span class="offer-tag">NEW</span>
        </div>
        <div class="visual-caption"><span class="caption-line"></span><span>DISCOVER / CONNECT / GO</span></div>
      </div>
      <div class="hero-bottom-note"><span class="scroll-mark">↓</span> SCROLL TO DISCOVER</div>
    </section>

    <section class="category-section shell" id="categories">
      <div class="section-topline"><span class="section-kicker">A WORLD OF LOCAL FINDS</span><span class="section-index">01 / CATEGORIES</span></div>
      <div class="section-heading-row">
        <div><h2>What are you <span class="gradient-text">in the mood for?</span></h2><p>From everyday essentials to places you’ll want to come back to.</p></div>
        <a class="text-link desktop-only" href="#places">Explore all categories <span>→</span></a>
      </div>
      <div class="category-grid">
        <button class="category-card active" data-category="all"><span class="category-icon icon-all"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/></svg></span><strong>Everything</strong><small>All around you</small><span class="category-arrow">↗</span></button>
        <button class="category-card" data-category="food"><span class="category-icon icon-food"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v7a3 3 0 0 0 6 0V3M8 3v18M17 3v18M17 3c2 2 2 5 0 7"/></svg></span><strong>Food & drink</strong><small>Restaurants, cafés</small><span class="category-arrow">↗</span></button>
        <button class="category-card" data-category="shopping"><span class="category-icon icon-shop"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg></span><strong>Shopping</strong><small>Stores & boutiques</small><span class="category-arrow">↗</span></button>
        <button class="category-card" data-category="wellness"><span class="category-icon icon-well"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13"/></svg></span><strong>Wellness</strong><small>Care & fitness</small><span class="category-arrow">↗</span></button>
        <button class="category-card" data-category="services"><span class="category-icon icon-service"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></svg></span><strong>Services</strong><small>Made for your day</small><span class="category-arrow">↗</span></button>
      </div>
    </section>

    <section class="nearby-section shell" id="places">
      <div class="section-topline"><span class="section-kicker">THE NEIGHBORHOOD EDIT</span><span class="section-index">02 / LOCAL PICKS</span></div>
      <div class="section-heading-row nearby-heading">
        <div><h2>Good things, <span class="gradient-text">close by.</span></h2><p>A few places worth knowing about. Your next stop could be here.</p></div>
        <div class="places-controls"><button class="filter-chip selected" data-filter="all">For you</button><button class="filter-chip" data-filter="open">Open now</button><button class="filter-chip" data-filter="offers">With offers</button></div>
      </div>
      <div class="places-grid" id="placesGrid"><div class="loading-state" id="placesLoading">Loading places around you…</div></div>
      <div class="empty-state" id="emptyState" hidden>No matching places found. Try another search or category.</div>
      <div class="center-cta"><a class="button button-ghost" href="#explore">Explore all nearby places <span class="arrow">↗</span></a></div>
      <p class="demo-note" id="placesNote">Live listings from DORO businesses.</p>
    </section>

    <section class="how-section shell" id="how-it-works">
      <div class="how-panel">
        <div class="how-copy"><div class="section-kicker">A BETTER WAY TO WANDER</div><h2>Good things happen <span class="gradient-text">when you look around.</span></h2><p>DORO brings your neighborhood into focus. Find places, catch local offers and make the most of wherever you are.</p><a href="#places" class="button button-primary">Start exploring <span class="arrow">↗</span></a></div>
        <div class="steps-list">
          <div class="step"><span class="step-number">01</span><div class="step-icon">⌕</div><div><strong>Find your kind of place</strong><small>Search by what you need, love or feel like discovering.</small></div><span class="step-line"></span></div>
          <div class="step"><span class="step-number">02</span><div class="step-icon">◎</div><div><strong>See what’s close</strong><small>Explore nearby businesses and useful local details.</small></div><span class="step-line"></span></div>
          <div class="step"><span class="step-number">03</span><div class="step-icon">↗</div><div><strong>Go make it yours</strong><small>Save a spot, find an offer and head out with a plan.</small></div></div>
        </div>
      </div>
    </section>

    <section class="business-section shell" id="business">
      <div class="business-card"><div class="business-orb"></div><div class="business-copy"><span class="section-kicker">FOR LOCAL BUSINESSES</span><h2>Be the place they <span class="gradient-text">find next.</span></h2><p>Put your business on the map. Reach nearby people, share what’s new and turn local discovery into real visits.</p><a class="button button-light" href="/login">List your business <span class="arrow">↗</span></a></div><div class="business-stat"><strong>YOUR<br>NEIGHBORHOOD.<br><em>YOUR STAGE.</em></strong><span>Make every nearby moment count.</span></div></div>
    </section>
  </main>

  <footer class="site-footer shell">
    <div class="footer-main"><a class="brand" href="#top"><span class="brand-mark"><img src="الأصول/رمز_دورو.svg" alt=""></span><span class="brand-name">DORO<span>.</span></span></a><p>Discover more. Wander better.</p><div class="footer-links"><a href="#explore">Explore</a><a href="#categories">Categories</a><a href="#business">For businesses</a><a href="mailto:hello@doro.example">Contact</a></div></div>
    <div class="footer-bottom"><span>© 2026 DORO. All rights reserved.</span><span>DISCOVER · CONNECT · GO</span></div>
  </footer>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
`;
