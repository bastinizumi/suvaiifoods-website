(() => {
  "use strict";

  const STORAGE_KEY = "suvaii_enquiry_basket_v1";

  const state = {
    soupFilter: "all",
    soupQuery: "",
    productFilter: "all",
    productQuery: "",
    basket: loadBasket()
  };

  // DOM References
  const siteHeader = document.getElementById("siteHeader");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");

  const soupFilterTabs = document.getElementById("soupFilterTabs");
  const soupSearchInput = document.getElementById("soupSearchInput");
  const soupGrid = document.getElementById("soupGrid");
  const soupTierButtons = document.querySelectorAll("[data-soup-tier]");
  const showcaseGrid = document.getElementById("showcaseGrid");

  const productFilterTabs = document.getElementById("productFilterTabs");
  const productSearchInput = document.getElementById("productSearchInput");
  const productGrid = document.getElementById("productGrid");

  const openBasketBtn = document.getElementById("openBasketBtn");
  const closeBasketBtn = document.getElementById("closeBasketBtn");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const basketDrawer = document.getElementById("basketDrawer");
  const basketCount = document.getElementById("basketCount");
  const basketItemsContainer = document.getElementById("basketItemsContainer");
  const basketFooter = document.getElementById("basketFooter");
  const basketOrderMode = document.getElementById("basketOrderMode");
  const basketCustomerInfo = document.getElementById("basketCustomerInfo");
  const checkoutWhatsappBtn = document.getElementById("checkoutWhatsappBtn");
  const copyEnquiryBtn = document.getElementById("copyEnquiryBtn");
  const clearBasketBtn = document.getElementById("clearBasketBtn");

  const contactForm = document.getElementById("contactForm");
  const enquiryTypeSelect = document.getElementById("enquiryType");
  const tradeEnquireBtn = document.getElementById("tradeEnquireBtn");
  const sendEmailBtn = document.getElementById("sendEmailBtn");
  const certificatesGrid = document.getElementById("certificatesGrid");
  const certModalBackdrop = document.getElementById("certModalBackdrop");
  const certModal = document.getElementById("certModal");
  const certModalBadge = document.getElementById("certModalBadge");
  const certModalTitle = document.getElementById("certModalTitle");
  const certModalAuthority = document.getElementById("certModalAuthority");
  const certModalDetails = document.getElementById("certModalDetails");
  const closeCertModalBtn = document.getElementById("closeCertModalBtn");
  const modalCopyCertBtn = document.getElementById("modalCopyCertBtn");
  const modalVerifyLink = document.getElementById("modalVerifyLink");
  const modalRequestCertBtn = document.getElementById("modalRequestCertBtn");
  const toastEl = document.getElementById("toast");
  const currentYearEl = document.getElementById("currentYear");

  let toastTimer = null;
  let activeCertificate = null;

  function loadBasket() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBasket() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.basket));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  function getSoupPackLabel(soup) {
    if (soup.tier === "herbal") {
      return "Herbal • Kg Packs";
    }
    if (soup.category === "special") {
      return "Special • Kg Packs";
    }
    return "Classic • Kg Packs";
  }

  function getItemQty(id) {
    const found = state.basket.find((item) => item.id === id);
    return found ? found.qty : 0;
  }

  function addToBasket(item) {
    const existing = state.basket.find((entry) => entry.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.basket.push({
        id: item.id,
        name: item.name,
        meta: item.meta,
        unit: item.unit || "kg",
        qty: 1
      });
    }
    saveBasket();
    updateBasketUI();
    renderSoups();
    renderProducts();
    showToast(`Added "${item.name}" to enquiry list`);
  }

  function updateQty(id, delta) {
    const index = state.basket.findIndex((entry) => entry.id === id);
    if (index === -1) return;
    state.basket[index].qty += delta;
    if (state.basket[index].qty <= 0) {
      state.basket.splice(index, 1);
    }
    saveBasket();
    updateBasketUI();
    renderSoups();
    renderProducts();
  }

  function clearBasket() {
    state.basket = [];
    saveBasket();
    updateBasketUI();
    renderSoups();
    renderProducts();
    showToast("Enquiry list cleared");
  }

  function formatEnquiryMessage() {
    const mode = basketOrderMode.value || "Retail";
    const info = basketCustomerInfo.value.trim();
    const lines = [
      `Hello *${BUSINESS_CONFIG.companyName} (${BUSINESS_CONFIG.brandName})*,`,
      `I would like to enquire / place an order:`,
      ``,
      `*Order Type:* ${mode}`
    ];

    if (info) {
      lines.push(`*Customer / Location:* ${info}`);
    }

    lines.push(``, `*Selected Items:*`);
    state.basket.forEach((item, idx) => {
      const unitLabel = item.unit === "bundle" ? (item.qty === 1 ? "bundle" : "bundles") : "kg/packs";
      lines.push(`${idx + 1}. ${item.name} (${item.meta}) — Qty: ${item.qty} ${unitLabel}`);
    });
    lines.push(``, `Please share rates (per kg / per bundle), availability, and dispatch details. Thank you!`);
    return lines.join("\n");
  }

  function renderSoups() {
    const query = state.soupQuery.trim().toLowerCase();
    const filtered = SOUP_VARIETIES.filter((soup) => {
      const matchesFilter =
        state.soupFilter === "all" || soup.category === state.soupFilter;
      const matchesSearch =
        !query ||
        soup.name.toLowerCase().includes(query) ||
        soup.note.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
      soupGrid.innerHTML = `
        <div class="empty-state">
          <p>No soup varieties match "<strong>${escapeHtml(state.soupQuery)}</strong>".</p>
          <button type="button" class="btn btn-outline btn-sm" id="resetSoupFilterBtn">Show All Soups</button>
        </div>
      `;
      return;
    }

    soupGrid.innerHTML = filtered
      .map((soup) => {
        const qty = getItemQty(soup.id);
        const categoryText =
          soup.category === "herbal"
            ? "Herbal"
            : soup.category === "special"
            ? "Non-Veg"
            : "Classic";
        const pillClass = `pill-${soup.category}`;
        const packText = getSoupPackLabel(soup);

        return `
          <article class="soup-card">
            <div>
              <div class="soup-card-top">
                <span class="pill-badge ${pillClass}">${categoryText}</span>
              </div>
              <h3 class="soup-name">${escapeHtml(soup.name)}</h3>
              <p class="soup-note">${escapeHtml(soup.note)}</p>
            </div>
            <div class="soup-card-footer">
              <span class="soup-rate ask">${escapeHtml(packText)}</span>
              <button
                type="button"
                class="add-item-btn ${qty > 0 ? "added" : ""}"
                data-add-type="soup"
                data-id="${soup.id}"
              >
                ${qty > 0 ? `Added (${qty})` : "+ Add"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderProductCard(prod) {
    const qty = getItemQty(prod.id);
    return `
      <article class="product-card">
        <div class="product-thumb">
          <img src="${prod.image}" alt="${escapeHtml(prod.name)}" loading="lazy" />
          <span class="product-sno">#${String(prod.sno).padStart(2, "0")}</span>
          ${
            prod.qualityTag
              ? `<span class="product-quality-pill">${escapeHtml(prod.qualityTag)}</span>`
              : ""
          }
          <span class="product-cat-pill">${escapeHtml(prod.categoryLabel)}</span>
        </div>
        <div class="product-body">
          <div>
            <h3 class="product-title">${escapeHtml(prod.name)}</h3>
            <p class="product-desc">${escapeHtml(prod.description)}</p>
          </div>
          <div class="product-footer">
            <span class="supply-badge">${escapeHtml(prod.supplyNote)}</span>
            <button
              type="button"
              class="add-item-btn ${qty > 0 ? "added" : ""}"
              data-add-type="product"
              data-id="${prod.id}"
            >
              ${qty > 0 ? `Added (${qty})` : "+ Add to Enquiry"}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderProducts() {
    const query = state.productQuery.trim().toLowerCase();
    const filtered = FOOD_PRODUCTS.filter((prod) => {
      const matchesFilter =
        state.productFilter === "all" || prod.category === state.productFilter;
      const matchesSearch =
        !query ||
        prod.name.toLowerCase().includes(query) ||
        prod.description.toLowerCase().includes(query) ||
        prod.categoryLabel.toLowerCase().includes(query) ||
        (prod.qualityTag && prod.qualityTag.toLowerCase().includes(query));
      return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
      productGrid.classList.remove("is-grouped");
      productGrid.innerHTML = `
        <div class="empty-state">
          <p>No products match "<strong>${escapeHtml(state.productQuery)}</strong>".</p>
          <button type="button" class="btn btn-outline btn-sm" id="resetProductFilterBtn">Show All Products</button>
        </div>
      `;
      return;
    }

    const useGrouped =
      state.productFilter === "all" &&
      !query &&
      typeof PRODUCT_SECTIONS !== "undefined" &&
      Array.isArray(PRODUCT_SECTIONS);

    if (!useGrouped) {
      productGrid.classList.remove("is-grouped");
      productGrid.innerHTML = filtered.map((prod) => renderProductCard(prod)).join("");
      return;
    }

    productGrid.classList.add("is-grouped");
    productGrid.innerHTML = PRODUCT_SECTIONS.map((section, idx) => {
      const sectionItems = filtered.filter((prod) => prod.category === section.id);
      if (sectionItems.length === 0) return "";
      const betweenHtml =
        idx < PRODUCT_SECTIONS.length - 1 && section.betweenHighlights && section.betweenHighlights.length
          ? `
          <div class="catalog-mid-ribbon" aria-label="Product highlights">
            ${section.betweenHighlights
              .map(
                (hl) => `
              <div class="mid-ribbon-pill">
                <strong>${escapeHtml(hl.label)}</strong>
                <span>${escapeHtml(hl.note)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        `
          : "";

      return `
        <section class="catalog-group" data-group="${escapeHtml(section.id)}">
          <div class="catalog-group-header">
            <div class="catalog-group-heading">
              <span class="catalog-group-step">${escapeHtml(section.step)}</span>
              <div>
                <h3 class="catalog-group-title">${escapeHtml(section.title)}</h3>
                <p class="catalog-group-sub">${escapeHtml(section.subtitle)}</p>
              </div>
            </div>
            <div class="catalog-group-tags">
              ${(section.highlights || [])
                .map((tag) => `<span class="group-quality-tag">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
          </div>
          <div class="product-cards-grid">
            ${sectionItems.map((prod) => renderProductCard(prod)).join("")}
          </div>
        </section>
        ${betweenHtml}
      `;
    }).join("");
  }

  function updateBasketUI() {
    const totalCount = state.basket.reduce((sum, item) => sum + item.qty, 0);
    basketCount.textContent = String(totalCount);

    if (state.basket.length === 0) {
      basketItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <p><strong>Your enquiry list is empty.</strong></p>
          <p>Tap <em>+ Add</em> on any soup variety or food product to prepare your WhatsApp order.</p>
          <button type="button" class="btn btn-outline btn-sm" id="drawerBrowseBtn">Browse Soups &amp; Products</button>
        </div>
      `;
      basketFooter.style.display = "none";
      return;
    }

    basketFooter.style.display = "grid";
    basketItemsContainer.innerHTML = state.basket
      .map(
        (item) => `
        <div class="basket-item">
          <div class="basket-item-info">
            <h4>${escapeHtml(item.name)}</h4>
            <span>${escapeHtml(item.meta)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
            <span class="qty-val">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderCertificates() {
    if (!certificatesGrid || typeof CERTIFICATES === "undefined") return;
    certificatesGrid.innerHTML = CERTIFICATES.map(
      (cert) => `
      <article class="cert-card${cert.idPending ? " is-pending" : ""}">
        <div>
          <div class="cert-card-top">
            <span class="cert-badge">${escapeHtml(cert.badge)}</span>
            <span class="cert-verified${cert.idPending ? " is-pending" : ""}">${
              cert.idPending ? "ID Updating" : "&#10003; Verified"
            }</span>
          </div>
          <h4 class="cert-title">${escapeHtml(cert.title)}</h4>
          <p class="cert-number${cert.idPending ? " is-pending" : ""}">${escapeHtml(cert.number)}</p>
          <p class="cert-summary">${escapeHtml(cert.summary)}</p>
        </div>
        <div class="cert-actions">
          <button
            type="button"
            class="btn btn-outline btn-sm btn-view-cert"
            data-cert-view="${cert.id}"
          >
            View Details
          </button>
          ${
            cert.idPending
              ? ""
              : `<button
            type="button"
            class="btn btn-ghost btn-sm btn-copy-cert"
            data-cert-copy="${cert.id}"
            aria-label="Copy ${escapeHtml(cert.title)} number"
          >
            Copy ID
          </button>`
          }
        </div>
      </article>
    `
    ).join("");
  }

  function openCertModal(certId) {
    if (!certModal || typeof CERTIFICATES === "undefined") return;
    const cert = CERTIFICATES.find((c) => c.id === certId);
    if (!cert) return;

    activeCertificate = cert;
    certModalBadge.textContent = cert.badge;
    certModalTitle.textContent = cert.title;
    certModalAuthority.textContent = cert.authority;
    certModalDetails.innerHTML = cert.details
      .map(
        (row) => `
        <div class="cert-detail-row">
          <span class="cert-detail-label">${escapeHtml(row.label)}</span>
          <span class="cert-detail-val">${escapeHtml(row.value)}</span>
        </div>
      `
      )
      .join("");

    if (modalCopyCertBtn) {
      modalCopyCertBtn.style.display = cert.idPending ? "none" : "inline-flex";
    }

    if (cert.verifyUrl) {
      modalVerifyLink.href = cert.verifyUrl;
      modalVerifyLink.style.display = "inline-flex";
    } else {
      modalVerifyLink.style.display = "none";
    }

    certModal.classList.add("open");
    certModalBackdrop.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
    certModalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove("open");
    certModalBackdrop.classList.remove("open");
    certModal.setAttribute("aria-hidden", "true");
    certModalBackdrop.setAttribute("aria-hidden", "true");
    if (!basketDrawer.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  function openDrawer() {
    basketDrawer.classList.add("open");
    drawerBackdrop.classList.add("open");
    basketDrawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    basketDrawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
    basketDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openExternalUrl(url) {
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup && window.location) {
      window.location.href = url;
    }
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to legacy textarea copy (works on file:// & older mobile browsers)
      }
    }
    if (typeof document.createElement !== "function" || !document.execCommand) {
      return false;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    document.body.removeChild(ta);
    return copied;
  }

  function setSoupFilter(filter) {
    state.soupFilter = filter;
    soupFilterTabs.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === filter);
    });
    soupTierButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.soupTier === filter);
    });
    renderSoups();
  }

  function setProductFilter(filter) {
    state.productFilter = filter;
    productFilterTabs.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === filter);
    });
    renderProducts();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bindEvents() {
    // Header scroll elevation
    window.addEventListener(
      "scroll",
      () => {
        siteHeader.classList.toggle("scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Mobile Menu Toggle + outside click & Escape close
    function closeMobileNav() {
      mainNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }

    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("click", (event) => {
      if (
        mainNav.classList.contains("open") &&
        siteHeader &&
        typeof siteHeader.contains === "function" &&
        !siteHeader.contains(event.target)
      ) {
        closeMobileNav();
      }
    });

    // Soup Filter Tabs, Tier Cards & Search
    soupFilterTabs.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      setSoupFilter(btn.dataset.filter);
    });

    soupTierButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextFilter = state.soupFilter === btn.dataset.soupTier ? "all" : btn.dataset.soupTier;
        setSoupFilter(nextFilter);
        if (typeof soupFilterTabs.scrollIntoView === "function") {
          soupFilterTabs.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    soupSearchInput.addEventListener("input", (event) => {
      state.soupQuery = event.target.value;
      renderSoups();
    });

    // Showcase Cards -> Jump to matching Product Category
    if (showcaseGrid) {
      showcaseGrid.addEventListener("click", (event) => {
        const card = event.target.closest("[data-product-cat]");
        if (!card) return;
        setProductFilter(card.dataset.productCat);
      });
    }

    // Product Filter Tabs & Search
    productFilterTabs.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      setProductFilter(btn.dataset.filter);
    });

    productSearchInput.addEventListener("input", (event) => {
      state.productQuery = event.target.value;
      renderProducts();
    });

    // Add to Enquiry / Reset Filter Delegation (Soups)
    soupGrid.addEventListener("click", (event) => {
      const resetBtn = event.target.closest("#resetSoupFilterBtn");
      if (resetBtn) {
        state.soupQuery = "";
        soupSearchInput.value = "";
        setSoupFilter("all");
        return;
      }
      const btn = event.target.closest("[data-add-type='soup']");
      if (!btn) return;
      const soup = SOUP_VARIETIES.find((s) => s.id === btn.dataset.id);
      if (!soup) return;
      addToBasket({
        id: soup.id,
        name: soup.name,
        meta: getSoupPackLabel(soup),
        unit: "kg"
      });
    });

    // Add to Enquiry / Reset Filter Delegation (Food Products)
    productGrid.addEventListener("click", (event) => {
      const resetBtn = event.target.closest("#resetProductFilterBtn");
      if (resetBtn) {
        state.productQuery = "";
        productSearchInput.value = "";
        setProductFilter("all");
        return;
      }
      const btn = event.target.closest("[data-add-type='product']");
      if (!btn) return;
      const prod = FOOD_PRODUCTS.find((p) => p.id === btn.dataset.id);
      if (!prod) return;
      const packType = prod.unit === "bundle" ? "Bundle Packs" : "Kg Packs";
      addToBasket({
        id: prod.id,
        name: prod.name,
        meta: `${prod.categoryLabel} • ${packType}`,
        unit: prod.unit || "kg"
      });
    });

    // Basket Drawer Controls
    openBasketBtn.addEventListener("click", openDrawer);
    closeBasketBtn.addEventListener("click", closeDrawer);
    drawerBackdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (certModal && certModal.classList.contains("open")) {
          closeCertModal();
        }
        if (basketDrawer.classList.contains("open")) {
          closeDrawer();
        }
        if (mainNav.classList.contains("open")) {
          closeMobileNav();
        }
      }
    });

    if (certificatesGrid) {
      certificatesGrid.addEventListener("click", async (event) => {
        const viewBtn = event.target.closest("[data-cert-view]");
        if (viewBtn) {
          openCertModal(viewBtn.dataset.certView);
          return;
        }
        const copyBtn = event.target.closest("[data-cert-copy]");
        if (copyBtn && typeof CERTIFICATES !== "undefined") {
          const cert = CERTIFICATES.find((c) => c.id === copyBtn.dataset.certCopy);
          if (!cert) return;
          const ok = await copyTextToClipboard(cert.number);
          showToast(ok ? `Copied ${cert.number}` : cert.number);
        }
      });
    }

    if (closeCertModalBtn) {
      closeCertModalBtn.addEventListener("click", closeCertModal);
    }
    if (certModalBackdrop) {
      certModalBackdrop.addEventListener("click", closeCertModal);
    }
    if (modalCopyCertBtn) {
      modalCopyCertBtn.addEventListener("click", async () => {
        if (!activeCertificate) return;
        const ok = await copyTextToClipboard(activeCertificate.number);
        showToast(ok ? `Copied ${activeCertificate.number}` : activeCertificate.number);
      });
    }
    if (modalRequestCertBtn) {
      modalRequestCertBtn.addEventListener("click", () => {
        if (!activeCertificate) return;
        const msg = encodeURIComponent(
          `Hello *${BUSINESS_CONFIG.companyName} (${BUSINESS_CONFIG.brandName})*, please share the official PDF copy of *${activeCertificate.title}* (${activeCertificate.number}) for supplier onboarding / verification.`
        );
        openExternalUrl(`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${msg}`);
      });
    }

    basketItemsContainer.addEventListener("click", (event) => {
      const browseBtn = event.target.closest("#drawerBrowseBtn");
      if (browseBtn) {
        closeDrawer();
        const soupsEl = document.getElementById("soups");
        if (soupsEl && typeof soupsEl.scrollIntoView === "function") {
          soupsEl.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
      const btn = event.target.closest("[data-qty-id]");
      if (!btn) return;
      updateQty(btn.dataset.qtyId, Number(btn.dataset.delta));
    });

    clearBasketBtn.addEventListener("click", clearBasket);

    copyEnquiryBtn.addEventListener("click", async () => {
      if (state.basket.length === 0) return;
      const text = formatEnquiryMessage().replace(/\*/g, "");
      const ok = await copyTextToClipboard(text);
      showToast(ok ? "Enquiry list copied to clipboard" : "Unable to copy — use Send on WhatsApp");
    });

    checkoutWhatsappBtn.addEventListener("click", () => {
      if (state.basket.length === 0) return;
      const msg = encodeURIComponent(formatEnquiryMessage());
      openExternalUrl(`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${msg}`);
    });

    if (tradeEnquireBtn && enquiryTypeSelect) {
      tradeEnquireBtn.addEventListener("click", () => {
        enquiryTypeSelect.value = "Export / Import Enquiry";
      });
    }

    // Direct Contact Form -> WhatsApp or Email
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const payload = readContactForm();
      if (!payload) return;

      const text = encodeURIComponent(
        [
          `Hello *${BUSINESS_CONFIG.companyName} (${BUSINESS_CONFIG.brandName})*,`,
          ``,
          `*Name / Business:* ${payload.name}`,
          `*Phone:* ${payload.phone}`,
          `*Enquiry Type:* ${payload.type}`,
          payload.city ? `*City / Country:* ${payload.city}` : null,
          `*Message:* ${payload.message}`
        ]
          .filter(Boolean)
          .join("\n")
      );

      openExternalUrl(`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${text}`);
      showToast("Opening WhatsApp with your enquiry...");
    });

    sendEmailBtn.addEventListener("click", () => {
      const payload = readContactForm();
      if (!payload) return;

      const subject = encodeURIComponent(`Suvaii / Vijai Enterprises Enquiry - ${payload.type}`);
      const body = encodeURIComponent(
        [
          `Name / Business: ${payload.name}`,
          `Phone: ${payload.phone}`,
          `Enquiry Type: ${payload.type}`,
          payload.city ? `City / Country: ${payload.city}` : "",
          ``,
          `Requirement:`,
          payload.message
        ]
          .filter((line, i) => line !== "" || i === 4)
          .join("\n")
      );

      const recipient = BUSINESS_CONFIG.enquiryEmail || BUSINESS_CONFIG.email;
      const ccParam =
        BUSINESS_CONFIG.email && BUSINESS_CONFIG.email !== recipient
          ? `cc=${encodeURIComponent(BUSINESS_CONFIG.email)}&`
          : "";
      window.location.href = `mailto:${recipient}?${ccParam}subject=${subject}&body=${body}`;
    });
  }

  function readContactForm() {
    const nameEl = document.getElementById("customerName");
    const phoneEl = document.getElementById("customerPhone");
    const typeEl = document.getElementById("enquiryType");
    const cityEl = document.getElementById("customerCity");
    const messageEl = document.getElementById("customerMessage");

    const name = nameEl.value.trim();
    const phone = phoneEl.value.trim();
    const type = typeEl.value;
    const city = cityEl.value.trim();
    const message = messageEl.value.trim();

    if (!name || !phone || !message) {
      const firstEmpty = !name ? nameEl : !phone ? phoneEl : messageEl;
      if (firstEmpty && typeof firstEmpty.focus === "function") {
        firstEmpty.focus();
      }
      showToast("Please fill Name, Phone, and Requirements");
      return null;
    }

    return { name, phone, type, city, message };
  }

  function init() {
    if (currentYearEl) {
      currentYearEl.textContent = String(new Date().getFullYear());
    }
    renderSoups();
    renderProducts();
    renderCertificates();
    updateBasketUI();
    bindEvents();
  }

  init();
})();
