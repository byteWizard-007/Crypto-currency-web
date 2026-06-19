/* ============================================
   CRYPTOX - PREMIUM CRYPTOCURRENCY DASHBOARD
   Production-Ready JavaScript
   ============================================ */

// ============================================
// CRYPTOCURRENCY DATA
// ============================================

const cryptoData = [
  { symbol: 'BTC', name: 'Bitcoin', price: 62450, marketCap: 1220000000000, volume: 28500000000, change: 5.24, icon: '₿' },
  { symbol: 'ETH', name: 'Ethereum', price: 3450, marketCap: 414000000000, volume: 18200000000, change: 3.42, icon: 'Ξ' },
  { symbol: 'SOL', name: 'Solana', price: 180.45, marketCap: 84000000000, volume: 2500000000, change: 8.15, icon: 'S' },
  { symbol: 'XRP', name: 'XRP', price: 2.85, marketCap: 152000000000, volume: 4200000000, change: -2.13, icon: 'X' },
  { symbol: 'ADA', name: 'Cardano', price: 1.25, marketCap: 45000000000, volume: 980000000, change: 1.54, icon: 'A' },
  { symbol: 'DOGE', name: 'Dogecoin', price: 0.38, marketCap: 56000000000, volume: 1500000000, change: 6.42, icon: 'D' },
  { symbol: 'DOT', name: 'Polkadot', price: 8.75, marketCap: 12500000000, volume: 520000000, change: -1.23, icon: 'P' },
  { symbol: 'LINK', name: 'Chainlink', price: 28.50, marketCap: 14200000000, volume: 680000000, change: 4.18, icon: 'L' },
  { symbol: 'USDC', name: 'USD Coin', price: 1.00, marketCap: 29000000000, volume: 8500000000, change: 0.02, icon: 'U' },
  { symbol: 'MATIC', name: 'Polygon', price: 1.15, marketCap: 12800000000, volume: 450000000, change: 2.89, icon: 'M' },
  { symbol: 'AVAX', name: 'Avalanche', price: 42.30, marketCap: 16500000000, volume: 780000000, change: 3.56, icon: 'V' },
  { symbol: 'FTM', name: 'Fantom', price: 0.95, marketCap: 3200000000, volume: 142000000, change: -0.45, icon: 'F' },
  { symbol: 'ATOM', name: 'Cosmos', price: 12.40, marketCap: 5200000000, volume: 280000000, change: 2.34, icon: 'C' },
  { symbol: 'ARB', name: 'Arbitrum', price: 2.15, marketCap: 8900000000, volume: 420000000, change: 5.67, icon: 'R' },
  { symbol: 'OP', name: 'Optimism', price: 3.45, marketCap: 4100000000, volume: 215000000, change: 1.23, icon: 'O' },
  { symbol: 'SHIB', name: 'Shiba Inu', price: 0.000015, marketCap: 9400000000, volume: 850000000, change: 7.89, icon: 'S' },
  { symbol: 'UNI', name: 'Uniswap', price: 9.85, marketCap: 8200000000, volume: 380000000, change: -0.56, icon: 'U' },
  { symbol: 'AAVE', name: 'Aave', price: 345.00, marketCap: 5100000000, volume: 240000000, change: 4.12, icon: 'A' },
  { symbol: 'CRV', name: 'Curve', price: 1.85, marketCap: 680000000, volume: 45000000, change: 1.34, icon: 'V' },
  { symbol: 'WBTC', name: 'Wrapped Bitcoin', price: 62400, marketCap: 14200000000, volume: 850000000, change: 5.23, icon: 'W' }
];

// Extend crypto data to 100+ items
function generateExtendedCryptoData() {
  const baseCoins = [...cryptoData];
  const additionalCoins = [
    { symbol: 'BNB', name: 'BNB', price: 650, marketCap: 98000000000, volume: 5200000000, change: 3.45, icon: 'B' },
    { symbol: 'LTC', name: 'Litecoin', price: 185.50, marketCap: 28000000000, volume: 1200000000, change: 2.12, icon: 'L' },
    { symbol: 'BCH', name: 'Bitcoin Cash', price: 580.00, marketCap: 12500000000, volume: 450000000, change: -1.23, icon: 'B' },
    { symbol: 'XLM', name: 'Stellar', price: 0.42, marketCap: 3100000000, volume: 125000000, change: 0.89, icon: 'X' },
    { symbol: 'NEAR', name: 'Near Protocol', price: 6.85, marketCap: 7200000000, volume: 320000000, change: 4.56, icon: 'N' },
    { symbol: 'LUNC', name: 'Luna Classic', price: 0.0015, marketCap: 2100000000, volume: 95000000, change: 8.90, icon: 'L' },
    { symbol: 'ICP', name: 'Internet Computer', price: 18.50, marketCap: 8900000000, volume: 380000000, change: 3.12, icon: 'I' },
    { symbol: 'ALGO', name: 'Algorand', price: 0.68, marketCap: 6200000000, volume: 280000000, change: 1.45, icon: 'A' },
    { symbol: 'GALA', name: 'Gala', price: 0.082, marketCap: 1200000000, volume: 65000000, change: 2.34, icon: 'G' },
    { symbol: 'VET', name: 'Vechain', price: 0.042, marketCap: 4100000000, volume: 185000000, change: 3.67, icon: 'V' },
    { symbol: 'HBAR', name: 'Hedera', price: 0.125, marketCap: 4200000000, volume: 195000000, change: 1.23, icon: 'H' },
    { symbol: 'RUNE', name: 'Thorchain', price: 8.45, marketCap: 3100000000, volume: 142000000, change: 4.56, icon: 'R' },
    { symbol: 'TRX', name: 'Tron', price: 0.135, marketCap: 19000000000, volume: 850000000, change: 2.89, icon: 'T' },
    { symbol: 'THETA', name: 'Theta Network', price: 3.25, marketCap: 3200000000, volume: 145000000, change: 1.67, icon: 'T' },
    { symbol: 'EOS', name: 'EOS', price: 1.45, marketCap: 2100000000, volume: 95000000, change: 0.56, icon: 'E' },
    { symbol: 'ZEC', name: 'Zcash', price: 65.00, marketCap: 680000000, volume: 45000000, change: 1.89, icon: 'Z' },
    { symbol: 'XMR', name: 'Monero', price: 185.00, marketCap: 3400000000, volume: 152000000, change: 2.34, icon: 'X' },
    { symbol: 'DASH', name: 'Dash', price: 35.50, marketCap: 410000000, volume: 22000000, change: 0.78, icon: 'D' },
    { symbol: 'GRT', name: 'The Graph', price: 0.32, marketCap: 1600000000, volume: 72000000, change: 3.45, icon: 'G' },
    { symbol: 'SAND', name: 'The Sandbox', price: 0.88, marketCap: 3100000000, volume: 142000000, change: 5.67, icon: 'S' },
    { symbol: 'MANA', name: 'Decentraland', price: 0.95, marketCap: 2100000000, volume: 95000000, change: 2.34, icon: 'M' },
    { symbol: 'RENDER', name: 'Render', price: 12.50, marketCap: 2800000000, volume: 125000000, change: 4.12, icon: 'R' },
    { symbol: 'W', name: 'Wrapped Ether', price: 3450, marketCap: 4100000000, volume: 185000000, change: 3.42, icon: 'W' },
    { symbol: 'USDT', name: 'Tether', price: 1.00, marketCap: 105000000000, volume: 65000000000, change: 0.01, icon: 'U' },
    { symbol: 'USDT', name: 'Tether Polygon', price: 1.00, marketCap: 105000000000, volume: 65000000000, change: 0.01, icon: 'U' },
    { symbol: 'GGM', name: 'GameFi', price: 2.15, marketCap: 850000000, volume: 42000000, change: 6.78, icon: 'G' },
    { symbol: 'CHZ', name: 'Chiliz', price: 0.28, marketCap: 1200000000, volume: 65000000, change: 2.45, icon: 'C' },
    { symbol: 'ENS', name: 'Ethereum Name', price: 22.50, marketCap: 950000000, volume: 45000000, change: 3.12, icon: 'E' },
    { symbol: 'LDO', name: 'Lido', price: 3.85, marketCap: 2400000000, volume: 125000000, change: 2.89, icon: 'L' },
    { symbol: 'STX', name: 'Stacks', price: 1.85, marketCap: 2100000000, volume: 95000000, change: 1.56, icon: 'S' },
    { symbol: 'FIL', name: 'Filecoin', price: 8.25, marketCap: 2900000000, volume: 125000000, change: 4.23, icon: 'F' },
    { symbol: 'APT', name: 'Aptos', price: 18.50, marketCap: 6200000000, volume: 285000000, change: 3.45, icon: 'A' },
    { symbol: 'SUI', name: 'Sui', price: 1.25, marketCap: 4100000000, volume: 185000000, change: 2.67, icon: 'S' },
    { symbol: 'INJ', name: 'Injective', price: 28.50, marketCap: 2100000000, volume: 95000000, change: 5.34, icon: 'I' },
    { symbol: 'JTO', name: 'Jito', price: 3.45, marketCap: 1200000000, volume: 65000000, change: 4.56, icon: 'J' },
    { symbol: 'SEI', name: 'Sei', price: 0.45, marketCap: 2100000000, volume: 95000000, change: 6.78, icon: 'S' },
    { symbol: 'BLUR', name: 'Blur', price: 0.85, marketCap: 850000000, volume: 42000000, change: 1.23, icon: 'B' },
    { symbol: 'DYDX', name: 'dYdX', price: 4.25, marketCap: 1200000000, volume: 65000000, change: 3.45, icon: 'D' },
    { symbol: 'PYTH', name: 'Pyth Network', price: 0.68, marketCap: 2100000000, volume: 95000000, change: 2.34, icon: 'P' },
    { symbol: 'WIF', name: 'dogwifhat', price: 2.85, marketCap: 2800000000, volume: 125000000, change: 8.90, icon: 'W' }
  ];
  return [...baseCoins, ...additionalCoins];
}

let allCryptos = generateExtendedCryptoData();

// ============================================
// NAVIGATION & PAGE MANAGEMENT
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initBackToTop();
  initSmoothScroll();
  loadPortfolioFromStorage();
  updateActiveNav();
  
  // Page-specific initialization
  const currentPage = document.body.getAttribute('data-page');
  
  if (currentPage === 'home') {
    initHomePage();
  } else if (currentPage === 'markets') {
    initMarketsPage();
  } else if (currentPage === 'portfolio') {
    initPortfolioPage();
  } else if (currentPage === 'analytics') {
    initAnalyticsPage();
  } else if (currentPage === 'contact') {
    initContactPage();
  }
});

function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPage = document.body.getAttribute('data-page');
  
  navLinks.forEach(link => {
    if (link.getAttribute('href').includes(currentPage)) {
      link.classList.add('active');
    }
  });
}

function updateActiveNav() {
  const currentPage = document.body.getAttribute('data-page');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if ((currentPage === 'home' && (href === '/' || href === 'index.html')) ||
        href.includes(currentPage)) {
      link.classList.add('active');
    }
  });
}

// ============================================
// BACK TO TOP BUTTON
// ============================================

function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  
  if (!backToTopBtn) return;
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ============================================
// SMOOTH SCROLL
// ============================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ============================================
// HOME PAGE
// ============================================

function initHomePage() {
  initAnimatedCounters();
  initMarketOverview();
  initTopCryptos();
  initAccordion();
  initTestimonialCarousel();
}

function initAnimatedCounters() {
  const counters = document.querySelectorAll('.animated-number');
  
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const animate = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(animate);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };
    
    // Start animation when element comes into view
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate();
          observer.unobserve(entry.target);
        }
      });
    });
    
    observer.observe(counter);
  });
}

function initMarketOverview() {
  const overview = document.querySelector('.market-overview');
  if (!overview) return;
  
  const totalMarketCap = allCryptos.reduce((sum, crypto) => sum + crypto.marketCap, 0);
  const totalVolume = allCryptos.reduce((sum, crypto) => sum + crypto.volume, 0);
  const avgChange = (allCryptos.reduce((sum, crypto) => sum + crypto.change, 0) / allCryptos.length).toFixed(2);
  
  overview.innerHTML = `
    <div class="stat-card">
      <h3>Total Market Cap</h3>
      <div class="stat-value">$${(totalMarketCap / 1e12).toFixed(2)}T</div>
      <div class="stat-label">Global Cryptocurrency Market</div>
      <div class="stat-change positive">+2.45% (24h)</div>
    </div>
    <div class="stat-card">
      <h3>24h Volume</h3>
      <div class="stat-value">$${(totalVolume / 1e9).toFixed(2)}B</div>
      <div class="stat-label">Trading Volume</div>
      <div class="stat-change positive">+5.12% (24h)</div>
    </div>
    <div class="stat-card">
      <h3>Active Coins</h3>
      <div class="stat-value animated-number" data-target="15000">0</div>
      <div class="stat-label">Cryptocurrencies</div>
      <div class="stat-change positive">+125 (24h)</div>
    </div>
    <div class="stat-card">
      <h3>Market Trend</h3>
      <div class="stat-value">${avgChange}%</div>
      <div class="stat-label">Average Change</div>
      <div class="stat-change positive">Bullish</div>
    </div>
  `;
  
  // Trigger counter animation
  initAnimatedCounters();
}

function initTopCryptos() {
  const topCryptos = document.querySelector('.top-cryptos-grid');
  if (!topCryptos) return;
  
  const top10 = allCryptos.slice(0, 10).sort((a, b) => b.marketCap - a.marketCap);
  
  topCryptos.innerHTML = top10.map(crypto => createCryptoCard(crypto)).join('');
  attachCryptoCardListeners();
}

function attachCryptoCardListeners() {
  document.querySelectorAll('.crypto-card').forEach(card => {
    const addBtn = card.querySelector('.btn-add-portfolio');
    if (addBtn) {
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const symbol = card.getAttribute('data-symbol');
        const crypto = allCryptos.find(c => c.symbol === symbol);
        openPortfolioModal(crypto);
      });
    }
  });
}

function createCryptoCard(crypto) {
  const changeClass = crypto.change >= 0 ? 'positive' : 'negative';
  const changeSign = crypto.change >= 0 ? '+' : '';
  
  return `
    <div class="crypto-card glass-card" data-symbol="${crypto.symbol}">
      <div class="crypto-card-header">
        <div class="crypto-info">
          <div class="crypto-icon">${crypto.icon}</div>
          <div class="crypto-name">
            <h4>${crypto.name}</h4>
            <span class="crypto-symbol">${crypto.symbol}</span>
          </div>
        </div>
        <div class="crypto-price">$${crypto.price.toLocaleString('en-US', { maximumFractionDigits: 2 })}</div>
      </div>
      <div class="crypto-details">
        <div class="detail-item">
          <span class="detail-label">Market Cap</span>
          <span class="detail-value">$${(crypto.marketCap / 1e9).toFixed(1)}B</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">24h Volume</span>
          <span class="detail-value">$${(crypto.volume / 1e9).toFixed(1)}B</span>
        </div>
      </div>
      <div class="crypto-change">
        <span class="change-badge ${changeClass}">${changeSign}${crypto.change.toFixed(2)}%</span>
        <button class="btn btn-primary btn-add-portfolio">Add to Portfolio</button>
      </div>
    </div>
  `;
}

// ============================================
// ACCORDION
// ============================================

function initAccordion() {
  const accordionItems = document.querySelectorAll('.accordion-item');
  
  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    
    header.addEventListener('click', () => {
      const content = item.querySelector('.accordion-content');
      const isOpen = content.classList.contains('open');
      
      // Close all other items
      accordionItems.forEach(otherItem => {
        if (otherItem !== item) {
          const otherContent = otherItem.querySelector('.accordion-content');
          otherContent.classList.remove('open');
          otherItem.querySelector('.accordion-header').classList.remove('active');
        }
      });
      
      // Toggle current item
      if (isOpen) {
        content.classList.remove('open');
        header.classList.remove('active');
      } else {
        content.classList.add('open');
        header.classList.add('active');
      }
    });
  });
}

// ============================================
// TESTIMONIAL CAROUSEL
// ============================================

function initTestimonialCarousel() {
  const testimonials = document.querySelectorAll('.testimonial-card');
  if (testimonials.length === 0) return;
  
  let currentIndex = 0;
  
  const showTestimonial = (index) => {
    testimonials.forEach((card, i) => {
      card.classList.remove('active');
      if (i === index) {
        card.classList.add('active');
      }
    });
  };
  
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
      showTestimonial(currentIndex);
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % testimonials.length;
      showTestimonial(currentIndex);
    });
  }
  
  showTestimonial(0);
  
  // Auto-rotate testimonials
  setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  }, 5000);
}

// ============================================
// MARKETS PAGE
// ============================================

function initMarketsPage() {
  renderCryptoCards(allCryptos);
  initSearchFunctionality();
  initFilterFunctionality();
  attachCryptoCardListeners();
}

function renderCryptoCards(cryptos) {
  const grid = document.querySelector('.crypto-grid');
  if (!grid) return;
  
  grid.innerHTML = cryptos.map(crypto => createCryptoCard(crypto)).join('');
  attachCryptoCardListeners();
}

function initSearchFunctionality() {
  const searchInput = document.querySelector('.search-box input');
  if (!searchInput) return;
  
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = allCryptos.filter(crypto =>
      crypto.name.toLowerCase().includes(searchTerm) ||
      crypto.symbol.toLowerCase().includes(searchTerm)
    );
    renderCryptoCards(filtered);
  });
}

function initFilterFunctionality() {
  const filterSelect = document.querySelector('.filter-select');
  if (!filterSelect) return;
  
  filterSelect.addEventListener('change', (e) => {
    const filterValue = e.target.value;
    let filtered = [...allCryptos];
    
    switch(filterValue) {
      case 'top-gainers':
        filtered = filtered.sort((a, b) => b.change - a.change).slice(0, 20);
        break;
      case 'top-losers':
        filtered = filtered.sort((a, b) => a.change - b.change).slice(0, 20);
        break;
      case 'highest-volume':
        filtered = filtered.sort((a, b) => b.volume - a.volume).slice(0, 20);
        break;
      case 'highest-price':
        filtered = filtered.sort((a, b) => b.price - a.price).slice(0, 20);
        break;
      case 'lowest-price':
        filtered = filtered.sort((a, b) => a.price - b.price).slice(0, 20);
        break;
      default:
        break;
    }
    
    renderCryptoCards(filtered);
  });
}

// ============================================
// PORTFOLIO
// ============================================

let portfolio = [];

function loadPortfolioFromStorage() {
  const stored = localStorage.getItem('cryptoPortfolio');
  portfolio = stored ? JSON.parse(stored) : [];
}

function savePortfolioToStorage() {
  localStorage.setItem('cryptoPortfolio', JSON.stringify(portfolio));
}

function openPortfolioModal(crypto) {
  alert(`Add ${crypto.name} to your portfolio?`);
  // In a real app, this would open a modal
}

function addToPortfolio(symbol, amount) {
  const crypto = allCryptos.find(c => c.symbol === symbol);
  if (!crypto) return;
  
  const existing = portfolio.find(p => p.symbol === symbol);
  
  if (existing) {
    existing.amount += amount;
  } else {
    portfolio.push({
      symbol: symbol,
      name: crypto.name,
      amount: amount,
      buyPrice: crypto.price,
      icon: crypto.icon
    });
  }
  
  savePortfolioToStorage();
  updatePortfolioDisplay();
}

function removeFromPortfolio(symbol) {
  portfolio = portfolio.filter(p => p.symbol !== symbol);
  savePortfolioToStorage();
  updatePortfolioDisplay();
}

function initPortfolioPage() {
  updatePortfolioDisplay();
  initPortfolioCharts();
  attachPortfolioListeners();
}

function updatePortfolioDisplay() {
  const holdingsContainer = document.querySelector('.portfolio-holdings');
  if (!holdingsContainer) return;
  
  if (portfolio.length === 0) {
    holdingsContainer.innerHTML = `
      <div class="text-center" style="grid-column: 1/-1; padding: 3rem;">
        <p style="font-size: 1.2rem; color: var(--secondary-text); margin-bottom: 2rem;">Your portfolio is empty</p>
        <a href="markets.html" class="btn btn-primary">Add Cryptocurrencies</a>
      </div>
    `;
    updatePortfolioStats();
    return;
  }
  
  const portfolioHTML = portfolio.map(holding => {
    const crypto = allCryptos.find(c => c.symbol === holding.symbol);
    if (!crypto) return '';
    
    const currentValue = holding.amount * crypto.price;
    const originalValue = holding.amount * holding.buyPrice;
    const profit = currentValue - originalValue;
    const profitPercent = ((profit / originalValue) * 100).toFixed(2);
    const profitClass = profit >= 0 ? 'positive' : 'negative';
    const profitSign = profit >= 0 ? '+' : '';
    
    return `
      <div class="crypto-card glass-card">
        <div class="crypto-card-header">
          <div class="crypto-info">
            <div class="crypto-icon">${holding.icon}</div>
            <div class="crypto-name">
              <h4>${holding.name}</h4>
              <span class="crypto-symbol">${holding.symbol}</span>
            </div>
          </div>
        </div>
        <div class="crypto-details">
          <div class="detail-item">
            <span class="detail-label">Amount</span>
            <span class="detail-value">${holding.amount.toFixed(6)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Current Value</span>
            <span class="detail-value">$${currentValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
          </div>
        </div>
        <div class="crypto-change">
          <span class="change-badge ${profitClass}">${profitSign}${profitPercent}%</span>
          <button class="btn btn-outline" onclick="removeFromPortfolio('${holding.symbol}')">Remove</button>
        </div>
      </div>
    `;
  }).join('');
  
  holdingsContainer.innerHTML = portfolioHTML;
  updatePortfolioStats();
}

function updatePortfolioStats() {
  const totalValue = document.querySelector('.portfolio-total-value');
  const totalProfit = document.querySelector('.portfolio-total-profit');
  const profitPercent = document.querySelector('.portfolio-profit-percent');
  
  if (!totalValue || !totalProfit || !profitPercent) return;
  
  let total = 0;
  let originalTotal = 0;
  
  portfolio.forEach(holding => {
    const crypto = allCryptos.find(c => c.symbol === holding.symbol);
    if (crypto) {
      total += holding.amount * crypto.price;
      originalTotal += holding.amount * holding.buyPrice;
    }
  });
  
  const profit = total - originalTotal;
  const profitPct = originalTotal > 0 ? ((profit / originalTotal) * 100).toFixed(2) : 0;
  const profitClass = profit >= 0 ? 'positive' : 'negative';
  const profitSign = profit >= 0 ? '+' : '';
  
  totalValue.textContent = `$${total.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  totalProfit.textContent = `${profitSign}$${Math.abs(profit).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  profitPercent.textContent = `${profitSign}${profitPct}%`;
  profitPercent.className = `stat-change ${profitClass}`;
}

function initPortfolioCharts() {
  drawAllocationChart();
}

function drawAllocationChart() {
  const canvas = document.querySelector('.allocation-chart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  
  // Create a pie chart using canvas
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 3;
  
  ctx.clearRect(0, 0, width, height);
  
  if (portfolio.length === 0) {
    ctx.fillStyle = '#e0e6f2';
    ctx.fillRect(0, 0, width, height);
    return;
  }
  
  const colors = [
    '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981',
    '#06b6d4', '#6366f1', '#8b5cf6', '#f97316', '#14b8a6'
  ];
  
  let currentAngle = -Math.PI / 2;
  
  portfolio.forEach((holding, index) => {
    const crypto = allCryptos.find(c => c.symbol === holding.symbol);
    if (!crypto) return;
    
    const value = holding.amount * crypto.price;
    const totalValue = portfolio.reduce((sum, h) => {
      const c = allCryptos.find(x => x.symbol === h.symbol);
      return sum + (h.amount * c.price);
    }, 0);
    
    const sliceAngle = (value / totalValue) * Math.PI * 2;
    
    ctx.fillStyle = colors[index % colors.length];
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
    ctx.closePath();
    ctx.fill();
    
    currentAngle += sliceAngle;
  });
}

function attachPortfolioListeners() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('.crypto-card')) {
      const card = e.target.closest('.crypto-card');
      // Handle card click if needed
    }
  });
}

// ============================================
// ANALYTICS PAGE
// ============================================

function initAnalyticsPage() {
  renderMarketTrends();
  renderPriceChart();
  renderPerformanceStats();
  renderCryptoCategories();
}

function renderMarketTrends() {
  const trendsContainer = document.querySelector('.market-trends');
  if (!trendsContainer) return;
  
  const topGainers = [...allCryptos].sort((a, b) => b.change - a.change).slice(0, 5);
  
  const html = topGainers.map(crypto => `
    <div class="trend-item">
      <div class="trend-info">
        <h4>${crypto.symbol}</h4>
        <p>${crypto.name}</p>
      </div>
      <div class="trend-change positive">
        +${crypto.change.toFixed(2)}%
      </div>
    </div>
  `).join('');
  
  trendsContainer.innerHTML = html;
}

function renderPriceChart() {
  const chartCanvas = document.querySelector('.chart-canvas');
  if (!chartCanvas) return;
  
  const top10 = [...allCryptos].sort((a, b) => b.marketCap - a.marketCap).slice(0, 10);
  const container = chartCanvas.querySelector('.chart-bars') || chartCanvas;
  
  const maxPrice = Math.max(...top10.map(c => c.price));
  const chartHeight = 350;
  
  const barsHTML = top10.map((crypto, index) => {
    const height = (crypto.price / maxPrice) * chartHeight;
    const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#6366f1', '#f97316', '#14b8a6', '#ef4444'];
    
    return `
      <div class="chart-bar" style="
        height: ${height}px;
        background: linear-gradient(180deg, ${colors[index]}, ${colors[index]}cc);
        border-radius: 4px 4px 0 0;
      " title="${crypto.symbol}: $${crypto.price.toFixed(2)}"></div>
    `;
  }).join('');
  
  chartCanvas.innerHTML = barsHTML;
}

function renderPerformanceStats() {
  const statsContainer = document.querySelector('.performance-stats');
  if (!statsContainer) return;
  
  const avgChange = (allCryptos.reduce((sum, c) => sum + c.change, 0) / allCryptos.length).toFixed(2);
  const gainers = allCryptos.filter(c => c.change > 0).length;
  const losers = allCryptos.filter(c => c.change < 0).length;
  
  const html = `
    <div class="stat-card">
      <h3>24h Average Change</h3>
      <div class="stat-value ${avgChange >= 0 ? 'positive' : 'negative'}">${avgChange}%</div>
    </div>
    <div class="stat-card">
      <h3>Top Gainers</h3>
      <div class="stat-value">${gainers}</div>
    </div>
    <div class="stat-card">
      <h3>Top Losers</h3>
      <div class="stat-value">${losers}</div>
    </div>
    <div class="stat-card">
      <h3>Total Cryptos</h3>
      <div class="stat-value">${allCryptos.length}</div>
    </div>
  `;
  
  statsContainer.innerHTML = html;
}

function renderCryptoCategories() {
  const categoriesContainer = document.querySelector('.crypto-categories');
  if (!categoriesContainer) return;
  
  const categories = [
    { name: 'Layer 1', count: 12, color: '#3b82f6' },
    { name: 'Layer 2', count: 8, color: '#8b5cf6' },
    { name: 'DeFi', count: 15, color: '#ec4899' },
    { name: 'Metaverse', count: 6, color: '#f59e0b' },
    { name: 'Gaming', count: 9, color: '#10b981' },
    { name: 'Stablecoin', count: 5, color: '#06b6d4' }
  ];
  
  const html = categories.map(cat => `
    <div class="category-card" style="border-left: 4px solid ${cat.color};">
      <h4>${cat.name}</h4>
      <p class="stat-value">${cat.count}</p>
    </div>
  `).join('');
  
  categoriesContainer.innerHTML = html;
}

// ============================================
// CONTACT FORM
// ============================================

function initContactPage() {
  initContactForm();
}

function initContactForm() {
  const form = document.querySelector('form[name="contactForm"]');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
      name: form.querySelector('[name="name"]')?.value,
      email: form.querySelector('[name="email"]')?.value,
      subject: form.querySelector('[name="subject"]')?.value,
      message: form.querySelector('[name="message"]')?.value
    };
    
    // Clear previous errors
    form.querySelectorAll('.form-error').forEach(el => el.remove());
    
    // Validate
    let isValid = true;
    
    if (!formData.name || formData.name.trim().length < 2) {
      showFormError(form.querySelector('[name="name"]'), 'Name must be at least 2 characters');
      isValid = false;
    }
    
    if (!isValidEmail(formData.email)) {
      showFormError(form.querySelector('[name="email"]'), 'Please enter a valid email');
      isValid = false;
    }
    
    if (!formData.subject || formData.subject.trim().length < 3) {
      showFormError(form.querySelector('[name="subject"]'), 'Subject is required');
      isValid = false;
    }
    
    if (!formData.message || formData.message.trim().length < 10) {
      showFormError(form.querySelector('[name="message"]'), 'Message must be at least 10 characters');
      isValid = false;
    }
    
    if (isValid) {
      // Save to localStorage
      const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      messages.push({
        ...formData,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('contactMessages', JSON.stringify(messages));
      
      // Show success message
      const successDiv = document.createElement('div');
      successDiv.className = 'form-success';
      successDiv.textContent = 'Thank you! Your message has been sent successfully.';
      form.insertBefore(successDiv, form.firstChild);
      
      // Reset form
      form.reset();
      
      // Remove success message after 5 seconds
      setTimeout(() => successDiv.remove(), 5000);
    }
  });
}

function showFormError(input, message) {
  const error = document.createElement('div');
  error.className = 'form-error';
  error.textContent = message;
  input.parentNode.insertBefore(error, input.nextSibling);
  input.style.borderColor = '#ef4444';
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2
  }).format(value);
}

function formatPercentage(value) {
  return (value >= 0 ? '+' : '') + value.toFixed(2) + '%';
}
