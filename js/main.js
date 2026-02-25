/* ===== MAIN.JS — White Space Analysis: Gef Camisetas Hombre ===== */

let DATA = null;

/* ---------- LOAD DATA ---------- */
async function init() {
  try {
    const res = await fetch('data/analysis.json');
    DATA = await res.json();
    renderCharts();
    renderCollection();
    setupBrandSelector();
    setupScrollAnimations();
    setupNavHighlight();
  } catch (e) {
    console.error('Error loading data:', e);
  }
}

/* ---------- CHART.JS DEFAULTS ---------- */
Chart.defaults.color = '#888';
Chart.defaults.borderColor = 'rgba(255,255,255,.06)';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.pointStyleWidth = 10;

const BRAND_COLORS = {
  Gef: '#C2703E',
  Zara: '#888888',
  Americanino: '#5B8DB8',
  Tennis: '#9CAF88',
  AmericanEagle: '#C4A97D'
};

const COLOR_MAP = {
  Negro: '#1a1a1a',
  Azul: '#3B7DD8',
  Beige: '#D4C5A0',
  Blanco: '#F5F5F0',
  Verde: '#4A8B5C',
  Gris: '#8C8C8C',
  Marrón: '#7B5B3A',
  Rosado: '#E8A0B4',
  Morado: '#7B4DAA',
  Rojo: '#CC3333',
  Amarillo: '#DAA520',
  Naranja: '#E0762C',
  Granate: '#722F37',
  Dorado: '#C5A55A',
  Plateado: '#A8A8A8'
};

/* ---------- CHARTS ---------- */
function renderCharts() {
  renderSkuChart();
  renderColorChart('Gef');
  renderToneChart();
  renderPricingChart();
  renderUseChart();
}

/* -- 1. SKU Count Bar Chart -- */
function renderSkuChart() {
  const ctx = document.getElementById('chartSkuCount').getContext('2d');
  const d = DATA.market_overview.men_tshirt_skus;
  const brands = Object.keys(d);
  const values = Object.values(d);

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: brands,
      datasets: [{
        label: 'SKUs Camisetas Hombre',
        data: values,
        backgroundColor: brands.map(b => BRAND_COLORS[b] || '#666'),
        borderRadius: 8,
        borderWidth: 0,
        barPercentage: 0.6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(0,0,0,.85)',
          titleColor: '#F0E6D3',
          bodyColor: '#ccc',
          borderColor: 'rgba(194,112,62,.3)',
          borderWidth: 1,
          cornerRadius: 10,
          padding: 12,
          callbacks: {
            label: ctx => `${ctx.parsed.x.toLocaleString()} SKUs`
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,.04)' },
          ticks: { callback: v => v.toLocaleString() }
        },
        y: {
          grid: { display: false },
          ticks: { font: { weight: 600, size: 13 }, color: '#ccc' }
        }
      }
    }
  });
}

/* -- 2. Color Distribution -- */
let colorChart = null;
function renderColorChart(brand) {
  const ctx = document.getElementById('chartColors').getContext('2d');
  const brandData = DATA.color_distribution[brand] || [];

  if (colorChart) colorChart.destroy();

  colorChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: brandData.map(d => d.color),
      datasets: [{
        label: `${brand} — SKUs por color`,
        data: brandData.map(d => d.skus),
        backgroundColor: brandData.map(d => {
          const hex = COLOR_MAP[d.color] || '#666';
          return hex;
        }),
        borderRadius: 6,
        borderWidth: 2,
        borderColor: brandData.map(d => {
          const hex = COLOR_MAP[d.color] || '#666';
          return d.color === 'Blanco' ? 'rgba(255,255,255,.3)' : hex;
        }),
        barPercentage: 0.65
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2.2,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(0,0,0,.9)',
          titleColor: '#F0E6D3',
          bodyColor: '#ccc',
          borderColor: 'rgba(194,112,62,.3)',
          borderWidth: 1,
          cornerRadius: 10,
          padding: 12,
          callbacks: {
            title: ctx => `${ctx[0].label} — ${brand}`,
            label: ctx => `${ctx.parsed.y} SKUs`
          }
        }
      },
      scales: {
        y: {
          grid: { color: 'rgba(255,255,255,.04)' },
          beginAtZero: true
        },
        x: {
          grid: { display: false },
          ticks: { font: { size: 11 }, color: '#aaa' }
        }
      }
    }
  });
}

/* -- 3. Tone Distribution -- */
function renderToneChart() {
  const ctx = document.getElementById('chartTones').getContext('2d');
  const d = DATA.color_tone_distribution;
  const brands = Object.keys(d);
  const tones = ['Claro', 'Medio', 'Oscuro'];
  const toneColors = {
    Claro: 'rgba(240,230,211,.7)',
    Medio: 'rgba(196,169,125,.7)',
    Oscuro: 'rgba(74,74,74,.8)'
  };

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: brands,
      datasets: tones.map(tone => ({
        label: tone,
        data: brands.map(b => d[b][tone] || 0),
        backgroundColor: toneColors[tone],
        borderRadius: 4,
        borderWidth: 0,
        barPercentage: 0.7
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2,
      plugins: {
        legend: {
          position: 'top',
          labels: { padding: 20, font: { size: 12 } }
        },
        tooltip: {
          backgroundColor: 'rgba(0,0,0,.9)',
          cornerRadius: 10,
          padding: 12
        }
      },
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: { font: { weight: 600 } }
        },
        y: {
          stacked: true,
          grid: { color: 'rgba(255,255,255,.04)' },
          ticks: { callback: v => v.toLocaleString() }
        }
      }
    }
  });
}

/* -- 4. Pricing Chart -- */
function renderPricingChart() {
  const ctx = document.getElementById('chartPricing').getContext('2d');
  const d = DATA.pricing;
  const brands = Object.keys(d);

  const datasets = [
    {
      label: 'P25',
      data: brands.map(b => d[b].p25),
      backgroundColor: 'rgba(156,175,136,.3)',
      borderColor: '#9CAF88',
      borderWidth: 2,
      borderRadius: 4,
      barPercentage: 0.5,
      order: 2
    },
    {
      label: 'P50 (Mediana)',
      data: brands.map(b => d[b].p50),
      backgroundColor: 'rgba(194,112,62,.5)',
      borderColor: '#C2703E',
      borderWidth: 2,
      borderRadius: 4,
      barPercentage: 0.5,
      order: 1
    },
    {
      label: 'P75',
      data: brands.map(b => d[b].p75),
      backgroundColor: 'rgba(196,169,125,.3)',
      borderColor: '#C4A97D',
      borderWidth: 2,
      borderRadius: 4,
      barPercentage: 0.5,
      order: 3
    }
  ];

  new Chart(ctx, {
    type: 'bar',
    data: { labels: brands, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2,
      plugins: {
        legend: { position: 'top', labels: { padding: 16 } },
        tooltip: {
          backgroundColor: 'rgba(0,0,0,.9)',
          cornerRadius: 10,
          padding: 12,
          callbacks: {
            label: ctx => `${ctx.dataset.label}: $${(ctx.parsed.y).toLocaleString()} COP`
          }
        }
      },
      scales: {
        y: {
          grid: { color: 'rgba(255,255,255,.04)' },
          ticks: { callback: v => '$' + (v / 1000).toFixed(0) + 'K' }
        },
        x: { grid: { display: false }, ticks: { font: { weight: 600 } } }
      }
    }
  });
}

/* -- 5. Use Distribution -- */
function renderUseChart() {
  const ctx = document.getElementById('chartUse').getContext('2d');
  const d = DATA.use_distribution;
  const brands = Object.keys(d);
  const uses = ['Exterior', 'Deportivo', 'Interior'];
  const useColors = {
    Exterior: 'rgba(196,169,125,.7)',
    Deportivo: 'rgba(194,112,62,.7)',
    Interior: 'rgba(61,90,128,.7)'
  };

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: brands,
      datasets: uses.map(use => ({
        label: use,
        data: brands.map(b => d[b][use] || 0),
        backgroundColor: useColors[use],
        borderRadius: 4,
        barPercentage: 0.65
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2,
      plugins: {
        legend: { position: 'top', labels: { padding: 20 } },
        tooltip: {
          backgroundColor: 'rgba(0,0,0,.9)',
          cornerRadius: 10,
          padding: 12
        }
      },
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: { font: { weight: 600 } }
        },
        y: {
          stacked: true,
          grid: { color: 'rgba(255,255,255,.04)' }
        }
      }
    }
  });
}

/* ---------- BRAND SELECTOR ---------- */
function setupBrandSelector() {
  const btns = document.querySelectorAll('.brand-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderColorChart(btn.dataset.brand);
    });
  });
}

/* ---------- COLLECTION CARDS ---------- */
function renderCollection() {
  const grid = document.getElementById('collectionGrid');
  const products = DATA.whitespace.collection;

  grid.innerHTML = products.map((p, i) => {
    const bgGradient = `linear-gradient(135deg, ${p.colors[0].hex}22, ${(p.colors[1] || p.colors[0]).hex}22)`;

    return `
      <div class="product-card fade-up" style="transition-delay: ${i * .15}s">
        <div class="product-visual" style="background: ${bgGradient};">
          <span class="product-sku-badge">${p.sku_id}</span>
          <span class="product-price-badge">$${p.price.toLocaleString()}</span>
          <div class="tshirt-icon">👕</div>
          <div class="product-colors-preview">
            ${p.colors.map(c => `
              <div class="color-circle" style="background: ${c.hex};" title="${c.name}">
                <span class="color-name-tip">${c.name}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="product-body">
          <h3 class="product-name">${p.name}</h3>
          <p class="product-fullname">${p.full_name}</p>
          <p class="product-desc">${p.description}</p>

          <div class="product-specs">
            <div class="spec-item">
              <div class="spec-label">Fit</div>
              <div class="spec-value">${p.fit}</div>
            </div>
            <div class="spec-item">
              <div class="spec-label">Manga</div>
              <div class="spec-value">${p.sleeve}</div>
            </div>
            <div class="spec-item">
              <div class="spec-label">Cuello</div>
              <div class="spec-value">${p.neckline}</div>
            </div>
            <div class="spec-item">
              <div class="spec-label">Peso</div>
              <div class="spec-value">${p.weight}</div>
            </div>
            <div class="spec-item" style="grid-column: 1 / -1;">
              <div class="spec-label">Material</div>
              <div class="spec-value">${p.material}</div>
            </div>
            <div class="spec-item" style="grid-column: 1 / -1;">
              <div class="spec-label">Tipo de Tela</div>
              <div class="spec-value">${p.fabric_type}</div>
            </div>
          </div>

          <div class="product-features">
            ${p.technical_features.map(f => `<span class="feature-tag">${f}</span>`).join('')}
          </div>

          <div class="product-occasions">
            <h5>Ocasiones de uso</h5>
            <div class="occasion-tags">
              ${p.occasions.map(o => `<span class="occasion-tag">${o}</span>`).join('')}
            </div>
          </div>

          <div class="product-image-concept">
            <h5>📸 Concepto Visual</h5>
            <p>${p.image_concept}</p>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ---------- SCROLL ANIMATIONS ---------- */
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-up, .gap-card, .insight-card, .price-card, .dna-card, .flow-step, .color-gap-card').forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
  });

  /* Trigger hero elements immediately */
  setTimeout(() => {
    document.querySelectorAll('#hero .container > *').forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity .6s ${i * .1}s ease, transform .6s ${i * .1}s ease`;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 50);
    });
  }, 100);
}

/* ---------- NAV HIGHLIGHT ---------- */
function setupNavHighlight() {
  const links = document.querySelectorAll('.nav-links a');
  const sections = Array.from(links).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  const onScroll = () => {
    const scrollY = window.scrollY + 120;
    let current = '';
    sections.forEach(s => {
      if (s.offsetTop <= scrollY) current = s.id;
    });
    links.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${current}` ? '#C2703E' : '';
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', init);
