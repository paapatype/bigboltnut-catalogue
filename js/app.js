// BigBoltNut Catalogue — Main Application (Full Catalogue)
// Filter engine (6 dims), search, 3D viewer manager, modal, comparison, quote basket

(function () {
  'use strict';

  // ---- STATE ----
  const state = {
    filters: { diameter: [], grade: [], standard: [], coating: [], material: [], application: [] },
    searchQuery: '',
    filteredProducts: [...PRODUCTS],
    activeViewers: new Map(),
    snapshotCache: new Map(),
    modalViewer: null,
    compareList: [],        // max 4 product IDs
    quoteBasket: []         // { productId, quantity, length, notes }
  };

  const FILTER_OPTIONS = buildFilterOptions(PRODUCTS);
  const MAX_CONCURRENT_VIEWERS = 8;
  const MAX_COMPARE = 4;

  // ---- INIT ----
  function init() {
    renderFilterChips();
    loadQuoteFromStorage();
    applyFiltersAndSearch();
    bindEvents();
    handleHashOnLoad();
    updateFilterBadge();
    updateQuoteBadge();
  }

  // ---- SEARCH ----
  function buildSearchIndex(product) {
    return [
      product.name, product.productCode, product.diameter,
      product.grade, product.material, product.standard,
      product.coating, product.threadType, product.category,
      product.subcategory,
      product.tensileStrength + 'MPa',
      ...product.applications
    ].join(' ').toLowerCase();
  }

  const searchIndex = new Map();
  PRODUCTS.forEach(p => searchIndex.set(p.id, buildSearchIndex(p)));

  function searchProducts(products, query) {
    if (!query.trim()) return products;
    const tokens = query.toLowerCase().trim().split(/\s+/);
    return products.filter(p => {
      const idx = searchIndex.get(p.id);
      return tokens.every(t => idx.includes(t));
    });
  }

  // ---- FILTERS ----
  function filterProducts(products) {
    return products.filter(p => {
      for (const dim of Object.keys(state.filters)) {
        const selected = state.filters[dim];
        if (selected.length === 0) continue;
        if (dim === 'application') {
          // application is an array field — match if any selected value is in product.applications
          if (!p.applications || !p.applications.some(a => selected.includes(a))) return false;
        } else {
          if (!selected.includes(p[dim])) return false;
        }
      }
      return true;
    });
  }

  function applyFiltersAndSearch() {
    let results = filterProducts(PRODUCTS);
    results = searchProducts(results, state.searchQuery);
    state.filteredProducts = results;
    renderProductGrid(results);
    updateResultCount(results.length);
    updateURLHash();
  }

  function toggleFilter(dimension, value) {
    const arr = state.filters[dimension];
    const idx = arr.indexOf(value);
    if (idx === -1) arr.push(value);
    else arr.splice(idx, 1);
    applyFiltersAndSearch();
    updateChipStates();
    updateFilterBadge();
  }

  function clearAllFilters() {
    for (const dim of Object.keys(state.filters)) state.filters[dim] = [];
    applyFiltersAndSearch();
    updateChipStates();
    updateFilterBadge();
  }

  // ---- RENDER FILTERS ----
  function renderFilterChips() {
    const container = document.getElementById('filters-inner');
    container.innerHTML = '';

    for (const [dim, options] of Object.entries(FILTER_OPTIONS)) {
      const group = document.createElement('div');
      group.className = 'filter-group';

      const label = document.createElement('label');
      label.textContent = dim.charAt(0).toUpperCase() + dim.slice(1);
      group.appendChild(label);

      const chips = document.createElement('div');
      chips.className = 'filter-chips';

      options.forEach(val => {
        const chip = document.createElement('button');
        chip.className = 'chip';
        chip.textContent = val;
        chip.dataset.dim = dim;
        chip.dataset.val = val;
        chip.addEventListener('click', () => toggleFilter(dim, val));
        chips.appendChild(chip);
      });

      group.appendChild(chips);
      container.appendChild(group);
    }

    const clearBtn = document.createElement('button');
    clearBtn.className = 'clear-filters';
    clearBtn.textContent = 'Clear All';
    clearBtn.addEventListener('click', clearAllFilters);
    container.appendChild(clearBtn);
  }

  function updateChipStates() {
    document.querySelectorAll('.chip').forEach(chip => {
      const dim = chip.dataset.dim;
      const val = chip.dataset.val;
      chip.classList.toggle('selected', state.filters[dim].includes(val));
    });
  }

  function updateFilterBadge() {
    const total = Object.values(state.filters).reduce((s, a) => s + a.length, 0);
    const badge = document.querySelector('.filter-toggle .badge');
    if (badge) {
      badge.textContent = total;
      badge.classList.toggle('active', total > 0);
    }
  }

  function updateResultCount(count) {
    const el = document.getElementById('result-count');
    if (el) el.textContent = count + ' product' + (count !== 1 ? 's' : '');
  }

  // ---- RENDER PRODUCT GRID ----
  function renderProductGrid(products) {
    const grid = document.getElementById('product-grid');
    state.activeViewers.forEach((v, id) => disposeViewer(id));
    grid.innerHTML = '';

    if (products.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No products found</h3>
          <p>Try adjusting your filters or search query.</p>
        </div>`;
      return;
    }

    products.forEach(p => {
      const card = createProductCard(p);
      grid.appendChild(card);
    });

    setupIntersectionObserver();
  }

  function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = product.id;

    const isCompared = state.compareList.includes(product.id);
    const isInQuote = state.quoteBasket.some(q => q.productId === product.id);

    card.innerHTML = `
      <div class="card-viewer" data-product-id="${product.id}">
        <div class="loader">Loading 3D...</div>
      </div>
      <div class="card-body">
        <div class="card-title">${product.name}</div>
        <div class="card-code">${product.productCode}</div>
        <div class="card-specs">
          <strong>${product.diameter}</strong> x ${product.lengthRange.min}–${product.lengthRange.max}mm &middot; Grade <strong>${product.grade}</strong><br>
          ${product.standard} &middot; ${product.coating} &middot; ${product.material}
        </div>
        <div class="card-tags">
          ${product.applications.map(a => `<span class="tag">${a}</span>`).join('')}
        </div>
        <div class="card-actions">
          <button class="btn btn-primary" data-action="detail" data-id="${product.id}">View Details</button>
          <button class="btn btn-quote-add${isInQuote ? ' in-quote' : ''}" data-action="add-quote" data-id="${product.id}" title="Add to Quote">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </button>
          <a class="btn btn-whatsapp" href="${buildWhatsAppURL(product)}" target="_blank" rel="noopener" title="Request Quote on WhatsApp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.326 0-4.474-.776-6.197-2.084l-.433-.33-3.084 1.033 1.033-3.084-.33-.433A9.961 9.961 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
          </a>
        </div>
        <label class="compare-check">
          <input type="checkbox" data-compare-id="${product.id}" ${isCompared ? 'checked' : ''}> Compare
        </label>
      </div>`;

    // Card click -> detail
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn') || e.target.closest('.compare-check')) return;
      openModal(product.id);
    });

    card.querySelector('[data-action="detail"]').addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(product.id);
    });

    // Add to quote
    card.querySelector('[data-action="add-quote"]').addEventListener('click', (e) => {
      e.stopPropagation();
      addToQuote(product.id);
    });

    // Compare checkbox
    card.querySelector('[data-compare-id]').addEventListener('change', (e) => {
      e.stopPropagation();
      toggleCompare(product.id);
    });

    return card;
  }

  // ---- 3D VIEWER MANAGER ----
  let observer;

  function setupIntersectionObserver() {
    if (observer) observer.disconnect();

    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const container = entry.target;
        const productId = container.dataset.productId;

        if (entry.isIntersecting && !state.snapshotCache.has(productId) && !state.activeViewers.has(productId)) {
          if (state.activeViewers.size < MAX_CONCURRENT_VIEWERS) {
            initCardViewer(container, productId);
          }
        }
      });
    }, { rootMargin: '100px' });

    document.querySelectorAll('.card-viewer').forEach(el => {
      const id = el.dataset.productId;
      if (state.snapshotCache.has(id)) {
        showSnapshot(el, id);
      } else {
        observer.observe(el);
      }
    });
  }

  function initCardViewer(container, productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        container.querySelector('.loader').textContent = '3D not supported';
        return;
      }
    } catch (e) {
      container.querySelector('.loader').textContent = '3D not supported';
      return;
    }

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0xd8d8dd, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
    dirLight.position.set(3, 5, 4);
    scene.add(dirLight);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.5, 1.8, 2.5);
    camera.lookAt(0, 0, 0);

    let envReady = false, texReady = false, envMap = null, textures = null;

    function tryStart() {
      if (!envReady || !texReady) return;

      scene.environment = envMap;
      const model = ShapeGenerators.generate(product, textures);
      scene.add(model);

      const loaderEl = container.querySelector('.loader');
      if (loaderEl) loaderEl.style.display = 'none';
      container.appendChild(renderer.domElement);

      let frame = 0;
      const totalFrames = 30;

      function animate() {
        frame++;
        model.rotation.y += 0.03;
        renderer.render(scene, camera);

        if (frame < totalFrames) {
          const animId = requestAnimationFrame(animate);
          state.activeViewers.set(productId, { renderer, scene, camera, animId });
        } else {
          const dataURL = renderer.domElement.toDataURL('image/png');
          state.snapshotCache.set(productId, dataURL);
          disposeViewer(productId);
          showSnapshot(container, productId);
        }
      }

      state.activeViewers.set(productId, { renderer, scene, camera, animId: null });
      animate();
    }

    ShapeGenerators.loadEnvMap(renderer, (env) => {
      envMap = env; envReady = true; tryStart();
    });
    ShapeGenerators.loadTextures((tex) => {
      textures = tex; texReady = true; tryStart();
    });
  }

  function showSnapshot(container, productId) {
    const dataURL = state.snapshotCache.get(productId);
    if (!dataURL) return;

    const canvas = container.querySelector('canvas');
    if (canvas) canvas.remove();
    const loader = container.querySelector('.loader');
    if (loader) loader.style.display = 'none';
    if (container.querySelector('.snapshot')) return;

    const img = document.createElement('img');
    img.className = 'snapshot';
    img.src = dataURL;
    img.alt = '3D Preview';
    container.appendChild(img);
  }

  function disposeViewer(productId) {
    const viewer = state.activeViewers.get(productId);
    if (!viewer) return;

    if (viewer.animId) cancelAnimationFrame(viewer.animId);
    if (viewer.renderer) {
      viewer.renderer.dispose();
      viewer.renderer.forceContextLoss();
      const canvas = viewer.renderer.domElement;
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    }
    state.activeViewers.delete(productId);
  }

  // ---- DETAIL MODAL ----
  function openModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const overlay = document.getElementById('modal-overlay');
    const body = document.getElementById('modal-body');
    const viewerEl = document.getElementById('modal-viewer');

    // Standards cross-ref
    const crossRef = STANDARDS_MAP[product.standard] || {};
    const crossRefHTML = Object.keys(crossRef).length > 0
      ? `<div class="standards-section">
           <h4>Standard Cross-Reference</h4>
           <div class="standards-list">
             <span class="standard-badge">${product.standard}</span>
             ${Object.entries(crossRef).map(([k, v]) => `<span class="standard-badge">${v}</span>`).join('')}
           </div>
         </div>`
      : '';

    // Related products (same category, different product)
    const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    const relatedHTML = related.length > 0
      ? `<div class="related-section">
           <h4>Related Products</h4>
           <div class="related-grid">
             ${related.map(r => `
               <div class="related-card" data-related-id="${r.id}">
                 <div class="related-title">${r.productCode}</div>
                 <div class="related-specs">${r.diameter} &middot; ${r.grade} &middot; ${r.coating}</div>
               </div>
             `).join('')}
           </div>
         </div>`
      : '';

    const isCompared = state.compareList.includes(product.id);
    const isInQuote = state.quoteBasket.some(q => q.productId === product.id);

    // Conditionally show tensile/proof rows
    const specRows = [
      `<tr><td>Diameter</td><td>${product.diameter}</td></tr>`,
      `<tr><td>Length Range</td><td>${product.lengthRange.min} – ${product.lengthRange.max} mm</td></tr>`,
      `<tr><td>Grade</td><td>${product.grade}</td></tr>`,
      `<tr><td>Material</td><td>${product.material}</td></tr>`,
      `<tr><td>Standard</td><td>${product.standard}</td></tr>`,
      `<tr><td>Coating</td><td>${product.coating}</td></tr>`
    ];
    if (product.tensileStrength) specRows.push(`<tr><td>Tensile Strength</td><td>${product.tensileStrength} MPa</td></tr>`);
    if (product.proofLoad) specRows.push(`<tr><td>Proof Load</td><td>${product.proofLoad} MPa</td></tr>`);
    specRows.push(
      `<tr><td>Hardness</td><td>${product.hardness}</td></tr>`,
      `<tr><td>Weight (per unit)</td><td>${product.weight} kg</td></tr>`,
      `<tr><td>Thread Type</td><td>${product.threadType}</td></tr>`,
      `<tr><td>Applications</td><td>${product.applications.join(', ')}</td></tr>`
    );

    body.innerHTML = `
      <h2 class="modal-title">${product.name}</h2>
      <div class="modal-code">${product.productCode}</div>
      <table class="specs-table">${specRows.join('')}</table>
      ${crossRefHTML}
      ${relatedHTML}
      <div class="modal-actions">
        <button class="btn btn-add-quote${isInQuote ? ' in-quote' : ''}" data-action="modal-add-quote" data-id="${product.id}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          ${isInQuote ? 'In Quote Basket' : 'Add to Quote'}
        </button>
        <a class="btn btn-whatsapp" href="${buildWhatsAppURL(product)}" target="_blank" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.326 0-4.474-.776-6.197-2.084l-.433-.33-3.084 1.033 1.033-3.084-.33-.433A9.961 9.961 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
          Request Quote on WhatsApp
        </a>
      </div>
      <label class="compare-check modal-compare">
        <input type="checkbox" data-compare-id="${product.id}" ${isCompared ? 'checked' : ''}> Compare this product
      </label>`;

    // Event: modal add to quote
    const addQuoteBtn = body.querySelector('[data-action="modal-add-quote"]');
    if (addQuoteBtn) {
      addQuoteBtn.addEventListener('click', () => addToQuote(product.id));
    }

    // Event: modal compare checkbox
    const compareCheck = body.querySelector('.modal-compare input');
    if (compareCheck) {
      compareCheck.addEventListener('change', () => toggleCompare(product.id));
    }

    // Event: related product cards
    body.querySelectorAll('[data-related-id]').forEach(el => {
      el.addEventListener('click', () => {
        closeModal();
        setTimeout(() => openModal(el.dataset.relatedId), 100);
      });
    });

    initModalViewer(viewerEl, product);
    window.location.hash = `product=${product.id}`;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.remove('open');
    document.body.style.overflow = '';

    if (state.modalViewer) {
      cancelAnimationFrame(state.modalViewer.animId);
      state.modalViewer.renderer.dispose();
      state.modalViewer.renderer.forceContextLoss();
      state.modalViewer.controls.dispose();
      document.getElementById('modal-viewer').innerHTML = '';
      state.modalViewer = null;
    }

    updateURLHash();
  }

  function initModalViewer(container, product) {
    if (state.modalViewer) {
      cancelAnimationFrame(state.modalViewer.animId);
      state.modalViewer.renderer.dispose();
      state.modalViewer.renderer.forceContextLoss();
      state.modalViewer.controls.dispose();
    }
    container.innerHTML = '';

    const width = container.clientWidth;
    const height = container.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0xd8d8dd, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
    dirLight.position.set(3, 5, 4);
    scene.add(dirLight);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(3, 2.2, 3);
    camera.lookAt(0, 0, 0);

    let envReady = false, texReady = false, envMap = null, textures = null;

    function tryStart() {
      if (!envReady || !texReady) return;
      scene.environment = envMap;
      const model = ShapeGenerators.generate(product, textures);
      scene.add(model);

      const controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.minDistance = 2;
      controls.maxDistance = 8;

      container.appendChild(renderer.domElement);

      function animate() {
        const animId = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
        state.modalViewer.animId = animId;
      }

      state.modalViewer = { renderer, scene, camera, controls, animId: null };
      animate();
    }

    ShapeGenerators.loadEnvMap(renderer, (env) => {
      envMap = env; envReady = true; tryStart();
    });
    ShapeGenerators.loadTextures((tex) => {
      textures = tex; texReady = true; tryStart();
    });
  }

  // ---- COMPARISON ----
  function toggleCompare(productId) {
    const idx = state.compareList.indexOf(productId);
    if (idx === -1) {
      if (state.compareList.length >= MAX_COMPARE) {
        state.compareList.shift(); // remove oldest
      }
      state.compareList.push(productId);
    } else {
      state.compareList.splice(idx, 1);
    }
    updateCompareUI();
  }

  function updateCompareUI() {
    // Update all checkboxes on page
    document.querySelectorAll('[data-compare-id]').forEach(cb => {
      cb.checked = state.compareList.includes(cb.dataset.compareId);
    });

    // Update compare tray
    const tray = document.getElementById('compare-tray');
    const thumbs = document.getElementById('compare-thumbs');
    const compareBtn = document.getElementById('compare-btn');
    const compareCount = document.getElementById('compare-count');

    if (state.compareList.length > 0) {
      tray.classList.add('visible');
      compareCount.textContent = state.compareList.length;
      compareBtn.disabled = state.compareList.length < 2;

      thumbs.innerHTML = state.compareList.map(id => {
        const p = PRODUCTS.find(pr => pr.id === id);
        return `<div class="compare-thumb" data-remove-compare="${id}" title="${p.productCode}">
          <span>${p.diameter}</span>
          <button class="compare-thumb-remove">&times;</button>
        </div>`;
      }).join('');

      // Bind remove buttons
      thumbs.querySelectorAll('[data-remove-compare]').forEach(el => {
        el.querySelector('.compare-thumb-remove').addEventListener('click', (e) => {
          e.stopPropagation();
          toggleCompare(el.dataset.removeCompare);
        });
      });
    } else {
      tray.classList.remove('visible');
    }
  }

  function clearCompare() {
    state.compareList = [];
    updateCompareUI();
  }

  function openComparisonModal() {
    if (state.compareList.length < 2) return;

    const products = state.compareList.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    const overlay = document.getElementById('comparison-overlay');
    const body = document.getElementById('comparison-body');

    const fields = [
      { key: 'diameter', label: 'Diameter' },
      { key: 'grade', label: 'Grade' },
      { key: 'material', label: 'Material' },
      { key: 'standard', label: 'Standard' },
      { key: 'coating', label: 'Coating' },
      { key: 'tensileStrength', label: 'Tensile Strength', suffix: ' MPa' },
      { key: 'proofLoad', label: 'Proof Load', suffix: ' MPa' },
      { key: 'hardness', label: 'Hardness' },
      { key: 'weight', label: 'Weight', suffix: ' kg' },
      { key: 'threadType', label: 'Thread Type' },
      { key: 'lengthRange', label: 'Length Range', format: v => `${v.min}–${v.max} mm` },
      { key: 'applications', label: 'Applications', format: v => v.join(', ') }
    ];

    const colWidth = Math.floor(100 / products.length);

    let html = `<div class="comparison-table">
      <div class="comparison-row comparison-header">
        <div class="comparison-label"></div>
        ${products.map(p => `
          <div class="comparison-cell" style="width:${colWidth}%">
            <div class="comparison-product-name">${p.productCode}</div>
            <div class="comparison-product-sub">${p.name}</div>
            <button class="btn btn-primary btn-sm" data-action="comp-detail" data-id="${p.id}">View Details</button>
          </div>
        `).join('')}
      </div>`;

    fields.forEach(f => {
      const values = products.map(p => {
        const val = p[f.key];
        if (f.format) return f.format(val);
        return val + (f.suffix || '');
      });

      // Check if values differ
      const allSame = values.every(v => v === values[0]);

      html += `<div class="comparison-row${!allSame ? ' diff' : ''}">
        <div class="comparison-label">${f.label}</div>
        ${values.map(v => `<div class="comparison-cell" style="width:${colWidth}%">${v}</div>`).join('')}
      </div>`;
    });

    html += '</div>';
    body.innerHTML = html;

    // Bind detail buttons
    body.querySelectorAll('[data-action="comp-detail"]').forEach(btn => {
      btn.addEventListener('click', () => {
        closeComparisonModal();
        setTimeout(() => openModal(btn.dataset.id), 100);
      });
    });

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeComparisonModal() {
    document.getElementById('comparison-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  // ---- QUOTE BASKET ----
  function loadQuoteFromStorage() {
    try {
      const saved = sessionStorage.getItem('bigboltnut-quote');
      if (saved) state.quoteBasket = JSON.parse(saved);
    } catch (e) { /* ignore */ }
  }

  function saveQuoteToStorage() {
    try {
      sessionStorage.setItem('bigboltnut-quote', JSON.stringify(state.quoteBasket));
    } catch (e) { /* ignore */ }
  }

  function addToQuote(productId) {
    const existing = state.quoteBasket.find(q => q.productId === productId);
    if (existing) {
      existing.quantity++;
    } else {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;
      state.quoteBasket.push({
        productId,
        quantity: 1,
        length: product.lengthRange.min,
        notes: ''
      });
    }
    saveQuoteToStorage();
    updateQuoteBadge();
    updateQuoteButtons();
  }

  function removeFromQuote(index) {
    state.quoteBasket.splice(index, 1);
    saveQuoteToStorage();
    updateQuoteBadge();
    updateQuoteButtons();
  }

  function clearQuoteBasket() {
    state.quoteBasket = [];
    saveQuoteToStorage();
    updateQuoteBadge();
    updateQuoteButtons();
  }

  function updateQuoteBadge() {
    const badge = document.getElementById('quote-badge');
    if (badge) {
      const count = state.quoteBasket.reduce((s, q) => s + q.quantity, 0);
      badge.textContent = count;
      badge.classList.toggle('active', count > 0);
    }
  }

  function updateQuoteButtons() {
    document.querySelectorAll('[data-action="add-quote"], [data-action="modal-add-quote"]').forEach(btn => {
      const id = btn.dataset.id;
      const inQuote = state.quoteBasket.some(q => q.productId === id);
      btn.classList.toggle('in-quote', inQuote);
    });
  }

  function openQuoteModal() {
    const overlay = document.getElementById('quote-overlay');
    const body = document.getElementById('quote-body');

    if (state.quoteBasket.length === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <h3>Quote basket is empty</h3>
          <p>Add products from the catalogue to build your quote request.</p>
        </div>`;
    } else {
      let itemsHTML = state.quoteBasket.map((item, idx) => {
        const p = PRODUCTS.find(pr => pr.id === item.productId);
        if (!p) return '';
        return `<div class="quote-item" data-quote-idx="${idx}">
          <div class="quote-item-info">
            <div class="quote-item-code">${p.productCode}</div>
            <div class="quote-item-desc">${p.name} &middot; ${p.diameter} &middot; ${p.grade} &middot; ${p.coating}</div>
          </div>
          <div class="quote-item-fields">
            <label>Qty<input type="number" class="quote-qty" value="${item.quantity}" min="1" max="99999" data-idx="${idx}"></label>
            <label>Length (mm)<input type="number" class="quote-length" value="${item.length}" min="${p.lengthRange.min}" max="${p.lengthRange.max}" data-idx="${idx}"></label>
          </div>
          <button class="quote-item-remove" data-remove-idx="${idx}">&times;</button>
        </div>`;
      }).join('');

      body.innerHTML = `
        <div class="quote-items">${itemsHTML}</div>
        <div class="quote-form">
          <h4>Contact Details</h4>
          <div class="quote-form-grid">
            <input type="text" id="q-company" class="quote-input" placeholder="Company Name">
            <input type="text" id="q-name" class="quote-input" placeholder="Your Name">
            <input type="email" id="q-email" class="quote-input" placeholder="Email Address">
            <input type="tel" id="q-phone" class="quote-input" placeholder="Phone Number">
            <input type="text" id="q-country" class="quote-input" placeholder="Country">
            <textarea id="q-message" class="quote-input quote-textarea" placeholder="Additional message..." rows="3"></textarea>
          </div>
          <div class="quote-submit-actions">
            <a id="quote-whatsapp" class="btn btn-whatsapp-lg" href="#" target="_blank" rel="noopener">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.326 0-4.474-.776-6.197-2.084l-.433-.33-3.084 1.033 1.033-3.084-.33-.433A9.961 9.961 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
              Send via WhatsApp
            </a>
            <a id="quote-email" class="btn btn-primary btn-lg" href="#">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Send via Email
            </a>
          </div>
          <button class="btn btn-outline clear-quote-btn">Clear Basket</button>
        </div>`;

      // Bind events
      body.querySelectorAll('.quote-qty').forEach(input => {
        input.addEventListener('change', (e) => {
          const idx = parseInt(e.target.dataset.idx);
          state.quoteBasket[idx].quantity = Math.max(1, parseInt(e.target.value) || 1);
          saveQuoteToStorage();
          updateQuoteBadge();
          updateQuoteLinks();
        });
      });

      body.querySelectorAll('.quote-length').forEach(input => {
        input.addEventListener('change', (e) => {
          const idx = parseInt(e.target.dataset.idx);
          state.quoteBasket[idx].length = parseInt(e.target.value) || state.quoteBasket[idx].length;
          saveQuoteToStorage();
          updateQuoteLinks();
        });
      });

      body.querySelectorAll('[data-remove-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          removeFromQuote(parseInt(btn.dataset.removeIdx));
          openQuoteModal(); // re-render
        });
      });

      body.querySelector('.clear-quote-btn').addEventListener('click', () => {
        clearQuoteBasket();
        openQuoteModal();
      });

      // Update links when contact fields change
      ['q-company', 'q-name', 'q-email', 'q-phone', 'q-country', 'q-message'].forEach(id => {
        const el = body.querySelector('#' + id);
        if (el) el.addEventListener('input', updateQuoteLinks);
      });

      updateQuoteLinks();
    }

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function updateQuoteLinks() {
    const getVal = id => (document.getElementById(id) || {}).value || '';

    const items = state.quoteBasket.map(item => {
      const p = PRODUCTS.find(pr => pr.id === item.productId);
      if (!p) return '';
      return `- ${p.productCode} | ${p.diameter} x ${item.length}mm | Grade ${p.grade} | ${p.coating} | Qty: ${item.quantity}`;
    }).filter(Boolean).join('\n');

    const contact = [
      getVal('q-company') && `Company: ${getVal('q-company')}`,
      getVal('q-name') && `Name: ${getVal('q-name')}`,
      getVal('q-email') && `Email: ${getVal('q-email')}`,
      getVal('q-phone') && `Phone: ${getVal('q-phone')}`,
      getVal('q-country') && `Country: ${getVal('q-country')}`
    ].filter(Boolean).join('\n');

    const message = getVal('q-message');

    const fullText = `Hi BigBoltNut,\n\nI'd like to request a quote for:\n\n${items}\n\n${contact ? contact + '\n\n' : ''}${message ? 'Message: ' + message + '\n\n' : ''}Thank you!`;

    const waLink = document.getElementById('quote-whatsapp');
    if (waLink) waLink.href = `https://wa.me/?text=${encodeURIComponent(fullText)}`;

    const emailLink = document.getElementById('quote-email');
    if (emailLink) {
      const subject = encodeURIComponent('Quote Request - BigBoltNut');
      const emailBody = encodeURIComponent(fullText);
      emailLink.href = `mailto:?subject=${subject}&body=${emailBody}`;
    }
  }

  function closeQuoteModal() {
    document.getElementById('quote-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  // ---- WHATSAPP (single product) ----
  function buildWhatsAppURL(product) {
    const text = `Hi BigBoltNut,\n\nI'm interested in:\n\n*${product.name}*\nCode: ${product.productCode}\n${product.diameter} x ${product.lengthRange.min}-${product.lengthRange.max}mm\nGrade: ${product.grade} | ${product.standard}\nCoating: ${product.coating}\nMaterial: ${product.material}\n\nPlease share pricing and availability.\n\nThank you!`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  // ---- URL HASH ----
  function updateURLHash() {
    const parts = [];
    for (const [dim, vals] of Object.entries(state.filters)) {
      if (vals.length > 0) parts.push(`${dim}=${vals.join(',')}`);
    }
    if (state.searchQuery) parts.push(`q=${encodeURIComponent(state.searchQuery)}`);
    window.location.hash = parts.length > 0 ? parts.join('&') : '';
  }

  function handleHashOnLoad() {
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const params = {};
    hash.split('&').forEach(part => {
      const [key, val] = part.split('=');
      if (key && val) params[decodeURIComponent(key)] = decodeURIComponent(val);
    });

    if (params.product) {
      setTimeout(() => openModal(params.product), 300);
      return;
    }

    for (const dim of Object.keys(state.filters)) {
      if (params[dim]) state.filters[dim] = params[dim].split(',');
    }

    if (params.q) {
      state.searchQuery = params.q;
      document.getElementById('search-input').value = params.q;
    }

    applyFiltersAndSearch();
    updateChipStates();
    updateFilterBadge();
  }

  // ---- EVENT BINDING ----
  function bindEvents() {
    // Search
    const searchInput = document.getElementById('search-input');
    let debounceTimer;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        state.searchQuery = searchInput.value;
        applyFiltersAndSearch();
      }, 200);
    });

    // Filter toggle (mobile)
    document.getElementById('filter-toggle').addEventListener('click', () => {
      document.getElementById('filters-panel').classList.toggle('open');
    });

    // Detail modal close
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeModal();
    });

    // Comparison tray buttons
    document.getElementById('compare-btn').addEventListener('click', openComparisonModal);
    document.getElementById('compare-clear').addEventListener('click', clearCompare);

    // Comparison modal close
    document.getElementById('comparison-close').addEventListener('click', closeComparisonModal);
    document.getElementById('comparison-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeComparisonModal();
    });

    // Quote button in header
    document.getElementById('quote-btn').addEventListener('click', openQuoteModal);

    // Quote modal close
    document.getElementById('quote-close').addEventListener('click', closeQuoteModal);
    document.getElementById('quote-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeQuoteModal();
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (document.getElementById('quote-overlay').classList.contains('open')) closeQuoteModal();
        else if (document.getElementById('comparison-overlay').classList.contains('open')) closeComparisonModal();
        else closeModal();
      }
    });

    // Scroll to top
    const scrollBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Hash navigation
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.slice(1);
      if (hash.startsWith('product=')) openModal(hash.split('=')[1]);
      else closeModal();
    });
  }

  // ---- BOOT ----
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
