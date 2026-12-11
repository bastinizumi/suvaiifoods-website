/**
 * Suvaii / Vijai Enterprises - Pure Vanilla JS Interactions
 * Operates directly on the static HTML cards and sections in index.html.
 */
(function () {
  "use strict";

  const BUSINESS_CONFIG = {
    brandName: "Suvaii",
    companyName: "Vijai Enterprises",
    whatsappNumber: "919080440677",
    phoneDisplay: "+91 90804 40677",
    email: "info@suvaiifoods.com",
    enquiryEmail: "enquiry@suvaiifoods.com"
  };

  const CERTIFICATES = {
    "cert-fssai": {
      id: "cert-fssai",
      badge: "Food Safety",
      title: "FSSAI Registration",
      number: "22421524000376",
      authority: "Food Safety and Standards Authority of India",
      details: [
        { label: "Registration No.", value: "22421524000376" },
        { label: "Enterprise Name", value: "VIJAI ENTERPRISES" },
        { label: "Compliance Scope", value: "Food Manufacturing, Packaging & Supply" },
        { label: "Location", value: "192, Vanniyar Street, Padi, Chennai - 600050" }
      ],
      verifyUrl: "https://foscos.fssai.gov.in/"
    },
    "cert-gst": {
      id: "cert-gst",
      badge: "Tax Compliance",
      title: "GST Registration (Form REG-06)",
      number: "33BJBPS3963F1Z7",
      authority: "Government of India — Goods & Services Tax",
      details: [
        { label: "GSTIN", value: "33BJBPS3963F1Z7" },
        { label: "Trade Name", value: "VIJAI ENTERPRISES" },
        { label: "Constitution / Type", value: "Proprietorship (Regular)" },
        { label: "Date of Liability", value: "01/07/2017" },
        { label: "Certificate Issue Date", value: "02/08/2018" }
      ],
      verifyUrl: "https://services.gst.gov.in/services/searchtp"
    },
    "cert-udyam": {
      id: "cert-udyam",
      badge: "MSME Manufacturing",
      title: "Udyam Registration Certificate",
      number: "UDYAM-TN-02-0076712",
      authority: "Ministry of MSME, Government of India",
      details: [
        { label: "Udyam Reg. No.", value: "UDYAM-TN-02-0076712" },
        { label: "Enterprise Name", value: "VIJAI ENTERPRISES (Micro — Manufacturing)" },
        { label: "Incorporated", value: "11/12/2010" },
        { label: "Udyam Reg. Date", value: "20/08/2021" },
        { label: "Registered Activities", value: "Spices processing (10795), Papads & Appalam (10796), Grain milling (10614)" },
        { label: "Official Address", value: "Door No 192/N 40, Vanniyar Street, Padi, Chennai - 600050" }
      ],
      verifyUrl: "https://udyamregistration.gov.in/"
    },
    "cert-iec": {
      id: "cert-iec",
      badge: "Global Export / Import",
      title: "Importer-Exporter Code (IEC)",
      number: "0416905862",
      authority: "DGFT — Ministry of Commerce & Industry, Govt. of India",
      details: [
        { label: "IEC Number", value: "0416905862" },
        { label: "Firm Name", value: "VIJAI ENTERPRISES (Proprietorship)" },
        { label: "Issue Date", value: "26/05/2016 (Last Modified: 13/05/2022)" },
        { label: "File Reference", value: "CHNIECPAMEND00003938AM23" },
        { label: "Registered Address", value: "Old No 40 New No 192, Vanniyar Street, Padi, Chennai - 600050" }
      ],
      verifyUrl: "https://dgft.gov.in/"
    },
    "cert-gem": {
      id: "cert-gem",
      badge: "GeM Portal",
      title: "GeM Seller Registration",
      number: "ID Updating Soon",
      idPending: true, // TODO: Replace with verified GeM Seller ID once shared by client
      authority: "Government e-Marketplace (GeM), Govt. of India",
      details: [
        { label: "GeM Seller ID", value: "ID Updating Soon (Pending Client Confirmation)" },
        { label: "Registered Firm", value: "VIJAI ENTERPRISES (Proprietorship)" },
        { label: "Brand Supplied", value: "Suvaii" },
        { label: "Supply Focus", value: "Pan-India Industrial Canteens, Hotels & Institutional Buyers" },
        { label: "Registered Address", value: "192, Vanniyar Street, Padi, Chennai - 600050" }
      ],
      verifyUrl: "https://gem.gov.in/"
    }
  };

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
  const mainNav = document.getElementById("mainNav");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");

  const soupGrid = document.getElementById("soupGrid");
  const soupFilterTabs = document.getElementById("soupFilterTabs");
  const soupSearchInput = document.getElementById("soupSearchInput");
  const soupTierButtons = document.querySelectorAll("[data-soup-tier]");
  const soupEmptyState = document.getElementById("soupEmptyState");
  const soupEmptyQuery = document.getElementById("soupEmptyQuery");
  const resetSoupFilterBtn = document.getElementById("resetSoupFilterBtn");

  const showcaseGrid = document.getElementById("showcaseGrid");
  const productGrid = document.getElementById("productGrid");
  const productFilterTabs = document.getElementById("productFilterTabs");
  const productSearchInput = document.getElementById("productSearchInput");
  const productEmptyState = document.getElementById("productEmptyState");
  const productEmptyQuery = document.getElementById("productEmptyQuery");
  const resetProductFilterBtn = document.getElementById("resetProductFilterBtn");

  const basketDrawer = document.getElementById("basketDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const openBasketBtn = document.getElementById("openBasketBtn");
  const closeBasketBtn = document.getElementById("closeBasketBtn");
  const basketCount = document.getElementById("basketCount");
  const basketItemsContainer = document.getElementById("basketItemsContainer");
  const basketFooter = document.getElementById("basketFooter");
  const basketOrderMode = document.getElementById("basketOrderMode");
  const basketCustomerInfo = document.getElementById("basketCustomerInfo");
  const copyEnquiryBtn = document.getElementById("copyEnquiryBtn");
  const checkoutWhatsappBtn = document.getElementById("checkoutWhatsappBtn");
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
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  function getItemQty(id) {
    const found = state.basket.find((item) => item.id === id);
    return found ? found.qty : 0;
  }

  function syncAddButtons() {
    document.querySelectorAll("[data-add-type]").forEach((btn) => {
      const qty = getItemQty(btn.dataset.id);
      const defaultLabel = btn.dataset.addType === "soup" ? "+ Add" : "+ Add to Enquiry";
      btn.classList.toggle("added", qty > 0);
      btn.textContent = qty > 0 ? `Added (${qty})` : defaultLabel;
    });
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
    syncAddButtons();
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
    syncAddButtons();
  }

  function clearBasket() {
    state.basket = [];
    saveBasket();
    updateBasketUI();
    syncAddButtons();
    showToast("Enquiry list cleared");
  }

  function formatEnquiryMessage() {
    const mode = basketOrderMode.value || "Pan-India Wholesale / Distributor";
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

  function filterSoups() {
    if (!soupGrid) return;
    const query = state.soupQuery.trim().toLowerCase();
    const cards = soupGrid.querySelectorAll(".soup-card");
    let visibleCount = 0;

    cards.forEach((card) => {
      const cat = card.dataset.category || "";
      const searchable = `${card.dataset.search || ""} ${card.textContent || ""}`.toLowerCase();
      const matchesFilter = state.soupFilter === "all" || cat === state.soupFilter;
      const matchesQuery = !query || searchable.includes(query);
      const isVisible = matchesFilter && matchesQuery;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (soupEmptyState) {
      soupEmptyState.hidden = visibleCount > 0;
      if (soupEmptyQuery) soupEmptyQuery.textContent = state.soupQuery;
    }
  }

  function filterProducts() {
    if (!productGrid) return;
    const query = state.productQuery.trim().toLowerCase();
    const groups = productGrid.querySelectorAll(".catalog-group");
    const ribbons = productGrid.querySelectorAll(".catalog-mid-ribbon");
    const isGrouped = state.productFilter === "all" && !query;
    let totalVisible = 0;

    groups.forEach((group) => {
      const cards = group.querySelectorAll(".product-card");
      let groupVisible = 0;

      cards.forEach((card) => {
        const cat = card.dataset.category || "";
        const searchable = `${card.dataset.search || ""} ${card.textContent || ""}`.toLowerCase();
        const matchesFilter = state.productFilter === "all" || cat === state.productFilter;
        const matchesQuery = !query || searchable.includes(query);
        const isVisible = matchesFilter && matchesQuery;
        card.hidden = !isVisible;
        if (isVisible) {
          groupVisible += 1;
          totalVisible += 1;
        }
      });

      group.hidden = groupVisible === 0;
    });

    ribbons.forEach((ribbon) => {
      ribbon.hidden = !isGrouped;
    });

    productGrid.classList.toggle("is-grouped", isGrouped && totalVisible > 0);

    if (productEmptyState) {
      productEmptyState.hidden = totalVisible > 0;
      if (productEmptyQuery) productEmptyQuery.textContent = state.productQuery;
    }
  }

  function updateBasketUI() {
    const totalCount = state.basket.reduce((sum, item) => sum + item.qty, 0);
    if (basketCount) {
      basketCount.textContent = String(totalCount);
    }

    if (!basketItemsContainer || !basketFooter) return;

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
            <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
            <span class="qty-val">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  function openCertModal(certId) {
    if (!certModal) return;
    const cert = CERTIFICATES[certId];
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
    if (!basketDrawer || !basketDrawer.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  function openDrawer() {
    if (!basketDrawer || !drawerBackdrop) return;
    basketDrawer.classList.add("open");
    drawerBackdrop.classList.add("open");
    basketDrawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!basketDrawer || !drawerBackdrop) return;
    basketDrawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
    basketDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openExternalUrl(url) {
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.href = url;
    }
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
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
    if (soupFilterTabs) {
      soupFilterTabs.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === filter);
      });
    }
    soupTierButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.soupTier === filter);
    });
    filterSoups();
  }

  function setProductFilter(filter) {
    state.productFilter = filter;
    if (productFilterTabs) {
      productFilterTabs.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === filter);
      });
    }
    filterProducts();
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
    window.addEventListener(
      "scroll",
      () => {
        if (siteHeader) {
          siteHeader.classList.toggle("scrolled", window.scrollY > 12);
        }
      },
      { passive: true }
    );

    function closeMobileNav() {
      if (!mainNav || !mobileMenuBtn) return;
      mainNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }

    if (mobileMenuBtn && mainNav) {
      mobileMenuBtn.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });

      mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileNav);
      });
    }

    document.addEventListener("click", (event) => {
      if (
        mainNav &&
        mainNav.classList.contains("open") &&
        siteHeader &&
        typeof siteHeader.contains === "function" &&
        !siteHeader.contains(event.target)
      ) {
        closeMobileNav();
      }
    });

    if (soupFilterTabs) {
      soupFilterTabs.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;
        setSoupFilter(btn.dataset.filter);
      });
    }

    soupTierButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextFilter = state.soupFilter === btn.dataset.soupTier ? "all" : btn.dataset.soupTier;
        setSoupFilter(nextFilter);
        if (soupFilterTabs && typeof soupFilterTabs.scrollIntoView === "function") {
          soupFilterTabs.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    if (soupSearchInput) {
      soupSearchInput.addEventListener("input", (event) => {
        state.soupQuery = event.target.value;
        filterSoups();
      });
    }

    if (resetSoupFilterBtn) {
      resetSoupFilterBtn.addEventListener("click", () => {
        state.soupQuery = "";
        if (soupSearchInput) soupSearchInput.value = "";
        setSoupFilter("all");
      });
    }

    if (showcaseGrid) {
      showcaseGrid.addEventListener("click", (event) => {
        const card = event.target.closest("[data-product-cat]");
        if (!card) return;
        setProductFilter(card.dataset.productCat);
      });
    }

    if (productFilterTabs) {
      productFilterTabs.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;
        setProductFilter(btn.dataset.filter);
      });
    }

    if (productSearchInput) {
      productSearchInput.addEventListener("input", (event) => {
        state.productQuery = event.target.value;
        filterProducts();
      });
    }

    if (resetProductFilterBtn) {
      resetProductFilterBtn.addEventListener("click", () => {
        state.productQuery = "";
        if (productSearchInput) productSearchInput.value = "";
        setProductFilter("all");
      });
    }

    if (soupGrid) {
      soupGrid.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-add-type='soup']");
        if (!btn) return;
        addToBasket({
          id: btn.dataset.id,
          name: btn.dataset.name,
          meta: btn.dataset.meta,
          unit: btn.dataset.unit || "kg"
        });
      });
    }

    if (productGrid) {
      productGrid.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-add-type='product']");
        if (!btn) return;
        addToBasket({
          id: btn.dataset.id,
          name: btn.dataset.name,
          meta: btn.dataset.meta,
          unit: btn.dataset.unit || "kg"
        });
      });
    }

    if (openBasketBtn) openBasketBtn.addEventListener("click", openDrawer);
    if (closeBasketBtn) closeBasketBtn.addEventListener("click", closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (certModal && certModal.classList.contains("open")) {
          closeCertModal();
        }
        if (basketDrawer && basketDrawer.classList.contains("open")) {
          closeDrawer();
        }
        if (mainNav && mainNav.classList.contains("open")) {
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
        if (copyBtn) {
          const cert = CERTIFICATES[copyBtn.dataset.certCopy];
          if (!cert) return;
          const ok = await copyTextToClipboard(cert.number);
          showToast(ok ? `Copied ${cert.number}` : cert.number);
        }
      });
    }

    if (closeCertModalBtn) closeCertModalBtn.addEventListener("click", closeCertModal);
    if (certModalBackdrop) certModalBackdrop.addEventListener("click", closeCertModal);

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

    if (basketItemsContainer) {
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
    }

    if (clearBasketBtn) clearBasketBtn.addEventListener("click", clearBasket);

    if (copyEnquiryBtn) {
      copyEnquiryBtn.addEventListener("click", async () => {
        if (state.basket.length === 0) return;
        const text = formatEnquiryMessage().replace(/\*/g, "");
        const ok = await copyTextToClipboard(text);
        showToast(ok ? "Enquiry list copied to clipboard" : "Unable to copy — use Send on WhatsApp");
      });
    }

    if (checkoutWhatsappBtn) {
      checkoutWhatsappBtn.addEventListener("click", () => {
        if (state.basket.length === 0) return;
        const msg = encodeURIComponent(formatEnquiryMessage());
        openExternalUrl(`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${msg}`);
      });
    }

    if (tradeEnquireBtn && enquiryTypeSelect) {
      tradeEnquireBtn.addEventListener("click", () => {
        enquiryTypeSelect.value = "Export / Import Enquiry";
      });
    }

    if (contactForm) {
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
    }

    if (sendEmailBtn) {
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
    syncAddButtons();
    updateBasketUI();
    filterSoups();
    filterProducts();
    bindEvents();
  }

  init();
})();
