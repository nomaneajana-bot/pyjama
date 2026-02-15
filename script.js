/* eslint-disable no-magic-numbers */
(() => {
  const config = window.LANDING_CONFIG;
  if (!config) return;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const fallbackImage = config?.product?.fallbackImage ?? "assets/product-placeholder.svg";

  const trackEvent = (name, payload = {}) => {
    const detail = { name, ...payload };
    window.dataLayer?.push?.({ event: `lp_${name}`, ...payload });
    window.dispatchEvent(new CustomEvent("lp:event", { detail }));
  };

  const applyImageSource = (imgEl, src, fallback = fallbackImage) => {
    if (!imgEl) return;
    const nextSrc = src || fallback;
    imgEl.onerror = () => {
      if (imgEl.src.endsWith(fallback)) return;
      imgEl.onerror = null;
      imgEl.src = fallback;
    };
    imgEl.src = nextSrc;
  };

  const applyProductImageSize = (imgEl) => {
    if (!imgEl) return;
    if (config?.product?.imageWidth) imgEl.width = config.product.imageWidth;
    if (config?.product?.imageHeight) imgEl.height = config.product.imageHeight;
  };

  const formatMoney = (amount) => {
    const currency = config?.product?.price?.currency ?? "";
    return `${amount} ${currency}`.trim();
  };

  const normalizeMoroccanPhone = (raw) => {
    const s = String(raw ?? "").replace(/\s/g, "").replace(/^\+212|^00212|^212/, "");
    const digits = s.replace(/\D/g, "");
    if (digits.length === 9 && /^[67]/.test(digits)) return digits;
    if (digits.length === 10 && digits.startsWith("0") && /[67]/.test(digits[1]))
      return digits.slice(1);
    return null;
  };

  const locale = config?.locale ?? "fr";
  const isRtl = locale === "ar";
  const t = (key, fallback) =>
    (isRtl && config?.copyAr?.[key]) ? config.copyAr[key] : (fallback ?? "");

  const applyLocale = () => {
    document.documentElement.lang = isRtl ? "ar" : "fr";
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  };

  const escapeText = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const iconSvg = (name) => {
    const common = 'width="18" height="18" viewBox="0 0 24 24" fill="none"';
    switch (name) {
      case "truck":
        return `<svg class="trust__icon" ${common} xmlns="http://www.w3.org/2000/svg"><path d="M3 7h11v10H3V7Z" stroke="currentColor" stroke-width="2" /><path d="M14 10h4l3 3v4h-7v-7Z" stroke="currentColor" stroke-width="2" /><path d="M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" stroke="currentColor" stroke-width="2" /><path d="M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" stroke="currentColor" stroke-width="2" /></svg>`;
      case "cash":
        return `<svg class="trust__icon" ${common} xmlns="http://www.w3.org/2000/svg"><path d="M4 7h16v10H4V7Z" stroke="currentColor" stroke-width="2" /><path d="M4 10c2 0 3-1 3-3m13 0c0 2 1 3 3 3m0 4c-2 0-3 1-3 3M7 17c0-2-1-3-3-3" stroke="currentColor" stroke-width="2" /><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" stroke-width="2" /></svg>`;
      case "shield":
        return `<svg class="trust__icon" ${common} xmlns="http://www.w3.org/2000/svg"><path d="M12 2 20 6v7c0 5-3.5 9-8 9s-8-4-8-9V6l8-4Z" stroke="currentColor" stroke-width="2" /></svg>`;
      case "spark":
        return `<svg class="trust__icon" ${common} xmlns="http://www.w3.org/2000/svg"><path d="M12 2l1.2 4.1L17 7.3l-3.8 1.2L12 13l-1.2-4.5L7 7.3l3.8-1.2L12 2Z" stroke="currentColor" stroke-width="2" /><path d="M5 14l.7 2.4L8 17l-2.3.6L5 20l-.7-2.4L2 17l2.3-.6L5 14Z" stroke="currentColor" stroke-width="2" /></svg>`;
      case "bolt":
        return `<svg class="trust__icon" ${common} xmlns="http://www.w3.org/2000/svg"><path d="M13 2 3 14h7l-1 8 12-14h-7l-1-6Z" stroke="currentColor" stroke-width="2" /></svg>`;
      case "badge":
        return `<svg class="trust__icon" ${common} xmlns="http://www.w3.org/2000/svg"><path d="M12 2 4 5v7c0 5 3.6 9 8 9s8-4 8-9V5l-8-3Z" stroke="currentColor" stroke-width="2" /><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="2" /></svg>`;
      case "person":
        return `<svg class="field__icon" ${common} xmlns="http://www.w3.org/2000/svg"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" stroke-width="2" /><path d="M6 20c0-3 3-6 6-6s6 3 6 6" stroke="currentColor" stroke-width="2" /></svg>`;
      case "location":
        return `<svg class="field__icon" ${common} xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8 2 5 5.5 5 9.5c0 4.5 7 10.5 7 10.5s7-6 7-10.5C19 5.5 16 2 12 2Z" stroke="currentColor" stroke-width="2" /><path d="M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" stroke-width="2" /></svg>`;
      case "phone":
        return `<svg class="field__icon" ${common} xmlns="http://www.w3.org/2000/svg"><path d="M8 3H6a2 2 0 0 0-2 2v2c0 4 2 8 6 10 4-2 6-6 6-10V5a2 2 0 0 0-2-2h-2" stroke="currentColor" stroke-width="2" /><path d="M8 7h4M8 11h2" stroke="currentColor" stroke-width="2" /></svg>`;
      default:
        return "";
    }
  };

  const setMeta = () => {
    document.title = config?.product?.name ?? document.title;
    const desc = config?.product?.subheadline ?? "";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", config?.product?.name ?? "");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", desc);
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage && config?.baseUrl) {
      ogImage.setAttribute(
        "content",
        new URL(config.product?.heroImage ?? "assets/pants-noir.png", config.baseUrl).href,
      );
    } else if (ogImage) {
      ogImage.setAttribute("content", config?.product?.heroImage ?? "");
    }
  };

  const renderTrustBar = () => {
    const mount = $("#trustItems");
    if (!mount) return;
    mount.innerHTML = "";

    const track = document.createElement("div");
    track.className = "topbar__marquee";

    for (const item of config?.trustBar ?? []) {
      const el = document.createElement("div");
      el.className = "trust";
      el.innerHTML = `${iconSvg(item.icon)}<span>${escapeText(item.text)}</span>`;
      track.append(el);
    }

    const trackClone = track.cloneNode(true);
    trackClone.querySelectorAll(".trust").forEach((t) => t.classList.add("topbar__marquee-dup"));
    track.append(...trackClone.childNodes);
    mount.append(track);
  };

  const renderHero = () => {

    const heroBullets = config?.product?.heroBullets;
    const subheadlineEl = $("#subheadline");
    const heroBulletsEl = $("#heroBullets");
    if (Array.isArray(heroBullets) && heroBullets.length > 0) {
      subheadlineEl.style.display = "none";
      heroBulletsEl.style.display = "";
      heroBulletsEl.innerHTML = heroBullets
        .map((t) => `<li>${escapeText(t)}</li>`)
        .join("");
    } else {
      subheadlineEl.style.display = "";
      subheadlineEl.textContent = config?.product?.subheadline ?? "";
      heroBulletsEl.style.display = "none";
      heroBulletsEl.innerHTML = "";
    }

    const price = config?.product?.price ?? {};
    const prefix = price.prefix ?? "";
    const now = price.now;
    const was = price.was;

    $("#pricePrefix").textContent = prefix ? `${prefix} ` : "";
    $("#priceNow").textContent = typeof now === "number" ? formatMoney(now) : "";
    $("#priceWas").textContent = typeof was === "number" ? formatMoney(was) : "";
    $("#priceNote").textContent = price.note ?? "";
    $("#priceDelivery").textContent = price.deliveryNote ?? "";

    const img = $("#heroImage");
    applyImageSource(img, config?.product?.heroImage);
    img.alt = config?.product?.name ?? "Image produit";
    applyProductImageSize(img);

    const waBtn = $("#ctaWhatsApp");
    if (waBtn) {
      waBtn.textContent = config?.order?.contact?.whatsappLabel ?? "Commander par WhatsApp";
    }

  };

  const renderBenefitsHow = () => {
    $("#benefitsTitle").textContent = config?.sections?.benefitsTitle ?? "";
    $("#howTitle").textContent = config?.sections?.howTitle ?? "";
    const grid = $("#benefitsHowGrid");
    if (!grid) return;
    grid.innerHTML = "";
    const benefits = config?.sections?.benefits ?? [];
    const steps = config?.sections?.howSteps ?? [];
    const count = Math.max(benefits.length, steps.length);
    for (let i = 0; i < count; i++) {
      const row = document.createElement("div");
      row.className = "benefits-how-row";
      const benefit = benefits[i];
      const step = steps[i];
      if (benefit) {
        const card = document.createElement("div");
        card.className = "card card--icon-left";
        const icon = document.createElement("div");
        icon.className = "card__icon";
        icon.innerHTML = iconSvg(benefit.icon);
        const body = document.createElement("div");
        const title = document.createElement("h3");
        title.className = "card__title";
        title.textContent = benefit.title ?? "";
        const text = document.createElement("p");
        text.className = "card__text";
        text.textContent = benefit.text ?? "";
        body.append(title, text);
        card.append(icon, body);
        row.append(card);
      }
      if (step) {
        const li = document.createElement("div");
        li.className = "step";
        const num = document.createElement("div");
        num.className = "step__num";
        num.textContent = String(i + 1);
        const body = document.createElement("div");
        const title = document.createElement("div");
        title.className = "step__title";
        title.textContent = step.title ?? "";
        const text = document.createElement("p");
        text.className = "step__text";
        text.textContent = step.text ?? "";
        body.append(title, text);
        li.append(num, body);
        row.append(li);
      }
      grid.append(row);
    }
  };

  const syncColorSwatchActive = (value) => {
    $$(".color-swatch").forEach((s) =>
      s.classList.toggle("color-swatch--active", s.dataset.value === value),
    );
  };

  const syncSizePillsActive = (value) => {
    $$("#heroSizePills .size-pill").forEach((p) =>
      p.classList.toggle("size-pill--active", p.dataset.value === value),
    );
  };

  const renderColorSwatches = () => {
    const colors = normalizeVariantOptions(config?.order?.options?.colors);
    const mount = $("#heroColorSwatches");
    if (!mount) return;
    mount.innerHTML = "";

    for (const opt of colors) {
      const swatch = document.createElement("button");
      swatch.type = "button";
      swatch.className = "color-swatch";
      swatch.dataset.value = opt.value;
      swatch.setAttribute("aria-label", `Couleur ${escapeText(opt.label)}`);

      if (opt.image) {
        const img = document.createElement("img");
        img.src = opt.image;
        img.alt = "";
        img.loading = "lazy";
        img.className = "color-swatch__img";
        swatch.appendChild(img);
      }
      const label = document.createElement("span");
      label.className = "color-swatch__label";
      label.textContent = opt.label;
      swatch.appendChild(label);

      swatch.addEventListener("click", () => {
        if (opt.image) setProductImage(opt.image);
        const colorSelect = document.querySelector('#orderForm [name="color"]');
        if (colorSelect) colorSelect.value = opt.value;
        updateSummary();
        syncColorSwatchActive(opt.value);
      });

      mount.appendChild(swatch);
    }
  };

  const renderHeroSizePills = () => {
    const sizes = normalizeVariantOptions(config?.order?.options?.sizes);
    const mount = $("#heroSizePills");
    const optionBlock = $("#heroSizeOption");
    if (!mount || !optionBlock) return;
    mount.innerHTML = "";
    if (!sizes.length) {
      optionBlock.style.display = "none";
      return;
    }
    optionBlock.style.display = "";
    for (const opt of sizes) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "size-pill";
      pill.dataset.value = opt.value;
      pill.textContent = opt.label;
      pill.setAttribute("aria-label", `Taille ${escapeText(opt.label)}`);
      pill.addEventListener("click", () => {
        const sizeSelect = document.querySelector('#orderForm [name="size"]');
        if (sizeSelect) sizeSelect.value = opt.value;
        updateSummary();
        syncSizePillsActive(opt.value);
      });
      mount.appendChild(pill);
    }
  };

  const renderGuarantee = () => {
    $("#guaranteeTitle").textContent = config?.sections?.guaranteeTitle ?? "";
    $("#guaranteeText").textContent = config?.sections?.guaranteeText ?? "";
  };

  const renderTestimonialCard = (t) => {
    const card = document.createElement("div");
    card.className = "card testimonial";
    const stars = document.createElement("div");
    stars.className = "stars";
    stars.textContent = "★".repeat(Math.max(1, Math.min(5, t.stars ?? 5)));
    const name = document.createElement("div");
    name.className = "testimonial__name";
    name.textContent = t.name ?? "";
    const text = document.createElement("p");
    text.className = "testimonial__text";
    text.textContent = t.text ?? "";
    card.append(stars, name, text);
    return card;
  };

  const renderTestimonials = () => {
    $("#testimonialsTitle").textContent = config?.sections?.testimonialsTitle ?? "";
    const grid = $("#testimonialsGrid");
    if (grid) {
      grid.innerHTML = "";
      for (const t of config?.sections?.testimonials ?? []) {
        grid.append(renderTestimonialCard(t));
      }
    }
    const gridRight = $("#testimonialsGridRight");
    if (gridRight) {
      gridRight.innerHTML = "";
      for (const t of config?.sections?.testimonialsRight ?? []) {
        gridRight.append(renderTestimonialCard(t));
      }
    }
  };

  const renderProductDetails = () => {
    const items = config?.sections?.productDetails ?? config?.product?.details ?? [];
    const list = Array.isArray(items) ? items : [];
    const mount = $("#productDetailsBlock");
    const section = document.getElementById("productDetails");
    if (!mount || !section) return;
    mount.innerHTML = "";
    if (list.length === 0) {
      section.style.display = "none";
      return;
    }
    section.style.display = "";
    for (const item of list) {
      const entry = document.createElement("div");
      entry.className = "details__item";
      const title = typeof item === "string" ? null : (item.title ?? item.label);
      const text = typeof item === "string" ? item : (item.text ?? item.body ?? "");
      if (title) {
        const h = document.createElement("h3");
        h.className = "details__title";
        h.textContent = title;
        entry.append(h);
      }
      const p = document.createElement("p");
      p.className = "details__text";
      p.textContent = text;
      entry.append(p);
      mount.append(entry);
    }
  };

  const renderFaq = () => {
    const titleEl = $("#faqTitle");
    const mount = $("#faq");
    if (!titleEl || !mount) return;
    titleEl.textContent = config?.sections?.faqTitle ?? "";
    mount.innerHTML = "";
    (config?.sections?.faq ?? []).forEach((item, idx) => {
      const d = document.createElement("details");
      if (idx === 0) d.open = true;
      const s = document.createElement("summary");
      s.textContent = item.q ?? "";
      const p = document.createElement("p");
      p.textContent = item.a ?? "";
      d.append(s, p);
      mount.append(d);
    });
  };

  let selectedPackId = config?.order?.packs?.[1]?.id ?? config?.order?.packs?.[0]?.id;

  const getSelectedPack = () =>
    (config?.order?.packs ?? []).find((p) => p.id === selectedPackId) ?? config?.order?.packs?.[0];

  const normalizeVariantOption = (option) => {
    if (typeof option === "string") {
      const value = option.trim();
      if (!value) return null;
      return { value, label: value };
    }

    if (!option || typeof option !== "object") return null;
    const label = String(option.label ?? option.value ?? "").trim();
    if (!label) return null;
    const value = String(option.value ?? label).trim();
    const image = typeof option.image === "string" ? option.image : undefined;
    return { value, label, image };
  };

  const normalizeVariantOptions = (options) =>
    (Array.isArray(options) ? options : [])
      .map((opt) => normalizeVariantOption(opt))
      .filter(Boolean);

  const getOrderFieldValue = (name) => {
    const el = document.querySelector(`#orderForm [name="${name}"]`);
    return String(el?.value ?? "").trim();
  };

  const setProductImage = (src) => {
    if (!src) return;
    const hero = $("#heroImage");
    const summary = $("#summaryImage");
    applyImageSource(hero, src);
    applyImageSource(summary, src);
  };

  const variantOptions = { colors: [], sizes: [] };

  const renderVariantSelect = ({ fieldId, name, options, placeholder }) => {
    const field = $(fieldId);
    const select = field?.querySelector("select");
    if (!field || !select) return;

    if (!options.length) {
      field.style.display = "none";
      select.innerHTML = "";
      select.required = false;
      return;
    }

    field.style.display = "";
    select.required = false;

    const previous = select.value;
    const optionHtml = options
      .map((opt) => `<option value="${escapeText(opt.value)}">${escapeText(opt.label)}</option>`)
      .join("");
    select.innerHTML =
      placeholder && options.length > 1
        ? `<option value="" disabled selected>${escapeText(placeholder)}</option>${optionHtml}`
        : optionHtml;

    const keep = options.some((opt) => opt.value === previous);
    if (keep) {
      select.value = previous;
    } else if (placeholder && options.length > 1) {
      select.value = "";
    } else {
      select.value = options[0].value;
    }

    select.onchange = () => {
      updateSummary();
      if (name === "color") {
        const chosen = variantOptions.colors.find((c) => c.value === select.value);
        if (chosen?.image) setProductImage(chosen.image);
        syncColorSwatchActive(select.value);
      }
      if (name === "size") syncSizePillsActive(select.value);
    };
  };

  const renderVariants = () => {
    variantOptions.colors = normalizeVariantOptions(config?.order?.options?.colors);
    variantOptions.sizes = normalizeVariantOptions(config?.order?.options?.sizes);

    renderVariantSelect({
      fieldId: "#colorField",
      name: "color",
      options: variantOptions.colors,
      placeholder: t("placeholderColor", "Choisir la couleur"),
    });
    renderVariantSelect({
      fieldId: "#sizeField",
      name: "size",
      options: variantOptions.sizes,
      placeholder: t("placeholderSize", "Choisir la taille"),
    });

    const color = getOrderFieldValue("color");
    const picked = variantOptions.colors.find((c) => c.value === color);
    if (picked?.image) setProductImage(picked.image);
    syncColorSwatchActive(color);
    syncSizePillsActive(getOrderFieldValue("size"));
  };

  const renderOrder = () => {
    const introEl = $("#orderFormIntro");
    const introText = config?.order?.orderFormIntro ?? "";
    if (introEl) {
      introEl.textContent = introText;
      introEl.style.display = introText ? "" : "none";
    }
    $("#fineprint").textContent = config?.sections?.fineprint ?? "";

    applyImageSource($("#summaryImage"), config?.product?.heroImage);
    $("#summaryImage").alt = config?.product?.name ?? "Image produit";
    applyProductImageSize($("#summaryImage"));
    $("#summaryName").textContent = config?.product?.name ?? "";
    $("#summaryMeta").textContent = config?.product?.price?.note ?? "";
    $("#stickyName").textContent = config?.product?.name ?? "";

    const packsMount = $("#packs");
    packsMount.innerHTML = "";
    const currency = config?.product?.price?.currency ?? "DH";
    for (const pack of config?.order?.packs ?? []) {
      const el = document.createElement("div");
      el.className = `pack ${pack.id === selectedPackId ? "pack--active" : ""}`.trim();
      el.dataset.packId = pack.id;

      const imgWrap = document.createElement("div");
      imgWrap.className = "pack__img-wrap";
      if (pack.image) {
        const img = document.createElement("img");
        img.className = "pack__img";
        img.src = pack.image;
        img.alt = "";
        img.loading = "lazy";
        imgWrap.appendChild(img);
      }

      const left = document.createElement("div");
      const title = document.createElement("div");
      title.className = "pack__title";
      title.textContent = pack.title ?? "";
      const meta = document.createElement("div");
      meta.className = "pack__meta";
      meta.textContent = pack.note ?? "";
      left.append(title, meta);
      if (pack.tag) {
        const tag = document.createElement("div");
        tag.className = "tag";
        tag.textContent = pack.tag;
        left.append(tag);
      }

      const right = document.createElement("div");
      right.className = "pack__price";
      const priceRow = document.createElement("div");
      priceRow.className = "pack__price-row";
      const now = document.createElement("div");
      now.className = "pack__now";
      now.textContent = typeof pack.price === "number" ? formatMoney(pack.price) : "";
      priceRow.appendChild(now);
      const was = document.createElement("div");
      was.className = "pack__was";
      was.textContent = typeof pack.compareAt === "number" ? formatMoney(pack.compareAt) : "";
      priceRow.appendChild(was);
      right.appendChild(priceRow);
      const discount = typeof pack.compareAt === "number" && typeof pack.price === "number" && pack.compareAt > pack.price
        ? pack.compareAt - pack.price
        : 0;
      if (discount > 0) {
        const discountEl = document.createElement("div");
        discountEl.className = "pack__discount";
        discountEl.textContent = `${currency.toLowerCase()} ${discount}-`;
        right.appendChild(discountEl);
      }

      el.append(imgWrap, left, right);
      el.addEventListener("click", () => {
        selectedPackId = pack.id;
        renderOrder();
        updateSticky();
        trackEvent("pack_selected", { packId: pack.id, packTitle: pack.title ?? "" });
      });

      packsMount.append(el);
    }

    renderVariants();
    renderHeroSizePills();
    syncSizePillsActive(getOrderFieldValue("size"));
    updateSummary();
    updateSticky();
    const stickyCta = $("#stickyCta");
    if (stickyCta) stickyCta.textContent = t("ctaLabel", config?.order?.ctaLabel ?? "Je commande");
  };

  const updateSummary = () => {
    const pack = getSelectedPack();
    const whatsappFloat = $("#whatsappFloat");
    if (whatsappFloat) {
      const url = buildWhatsAppUrl({
        preview: true,
        color: getOrderFieldValue("color"),
        size: getOrderFieldValue("size"),
        city: getOrderFieldValue("city"),
      });
      if (url) whatsappFloat.href = url;
    }
    $("#summaryPack").textContent = pack?.title ?? "";

    const colorLine = $("#summaryColorLine");
    const sizeLine = $("#summarySizeLine");
    if (colorLine) colorLine.style.display = variantOptions.colors.length ? "" : "none";
    if (sizeLine) sizeLine.style.display = variantOptions.sizes.length ? "" : "none";

    if (variantOptions.colors.length) {
      const color = getOrderFieldValue("color");
      $("#summaryColor").textContent = color || "—";
    }
    if (variantOptions.sizes.length) {
      const size = getOrderFieldValue("size");
      $("#summarySize").textContent = size || "—";
    }

    const price = typeof pack?.price === "number" ? formatMoney(pack.price) : "";
    $("#summaryPrice").textContent = price;

    const city = getOrderFieldValue("city");
    const delivery = typeof window.SENDIT_LOOKUP === "function" ? window.SENDIT_LOOKUP(city) : null;
    const deliveryLine = $("#summaryDeliveryLine");
    const summaryDelivery = $("#summaryDelivery");
    const summaryTotal = $("#summaryTotal");
    const productPrice = typeof pack?.price === "number" ? pack.price : 0;
    if (delivery && city) {
      const deliveryFee = delivery.price;
      const deliveryStr = `${formatMoney(deliveryFee)} • ${delivery.delais}`;
      if (summaryDelivery) summaryDelivery.textContent = deliveryStr;
      const total = productPrice + deliveryFee;
      if (summaryTotal) summaryTotal.textContent = formatMoney(total);
    } else {
      if (summaryDelivery) summaryDelivery.textContent = t("placeholderCity", "Choisir la ville");
      if (summaryTotal) summaryTotal.textContent = price;
    }
  };

  const updateSticky = () => {
    const pack = getSelectedPack();
    const productPrice = typeof pack?.price === "number" ? pack.price : 0;
    const city = getOrderFieldValue("city");
    const delivery = city && typeof window.SENDIT_LOOKUP === "function" ? window.SENDIT_LOOKUP(city) : null;
    const deliveryFee = delivery?.price ?? 0;
    const total = productPrice + deliveryFee;
    const price = total > 0 ? formatMoney(total) : "";
    $("#stickyPack").textContent = pack?.title ?? "";
    $("#stickyAmount").textContent = price;
  };

  const bindActions = () => {
    $("#stickyCta")?.addEventListener("click", (e) => {
      e.preventDefault();
      trackEvent("cta_sticky_click");
      const url = buildWhatsAppUrl({
        preview: true,
        color: getOrderFieldValue("color"),
        size: getOrderFieldValue("size"),
        city: getOrderFieldValue("city"),
      });
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    });

    const waBtn = $("#ctaWhatsApp");
    if (waBtn) {
      waBtn.addEventListener("click", () => {
        trackEvent("cta_whatsapp_click");
        const url = buildWhatsAppUrl({
          preview: true,
          color: getOrderFieldValue("color"),
          size: getOrderFieldValue("size"),
        });
        if (url) window.open(url, "_blank", "noopener,noreferrer");
      });
    }

    const whatsappFloat = $("#whatsappFloat");
    if (whatsappFloat) {
      whatsappFloat.addEventListener("click", () => trackEvent("cta_whatsapp_click"));
    }

    $("#callBtn").addEventListener("click", () => {
      const phone = config?.order?.contact?.phone;
      if (!phone) return;
      trackEvent("cta_call_click");
      window.location.href = `tel:${phone}`;
    });

    const orderForm = $("#orderForm");
    let hasTrackedFormStart = false;
    orderForm.addEventListener(
      "input",
      () => {
        if (hasTrackedFormStart) return;
        hasTrackedFormStart = true;
        trackEvent("form_started");
      },
      { once: true },
    );

    const showDeliveryToast = (deliveryFee, totalAmount) => {
      const toast = $("#deliveryToast");
      if (!toast) return;
      toast.textContent = `+${formatMoney(deliveryFee)} livraison • Total : ${formatMoney(totalAmount)}`;
      toast.classList.add("toast--show");
      clearTimeout(showDeliveryToast._timer);
      showDeliveryToast._timer = setTimeout(() => {
        toast.classList.remove("toast--show");
      }, 3000);
    };

    const cityInput = $("#cityInput");
    if (cityInput && typeof window.SENDIT_LOOKUP === "function") {
      const updateDeliveryInfo = () => {
        const city = String(cityInput?.value ?? "").trim();
        const deliveryInfo = $("#deliveryInfo");
        if (!deliveryInfo) return;
        if (!city) {
          deliveryInfo.textContent = "";
          deliveryInfo.style.display = "none";
          updateSummary();
          updateSticky();
          return;
        }
        const d = window.SENDIT_LOOKUP(city);
        const pack = getSelectedPack();
        const productPrice = typeof pack?.price === "number" ? pack.price : 0;
        if (d) {
          deliveryInfo.textContent = `Livraison : ${formatMoney(d.price)} • ${d.delais}`;
          deliveryInfo.style.display = "";
          showDeliveryToast(d.price, productPrice + d.price);
        } else {
          deliveryInfo.textContent = "";
          deliveryInfo.style.display = "none";
        }
        updateSummary();
        updateSticky();
      };
      cityInput.addEventListener("change", updateDeliveryInfo);
    }

    const fieldMap = {
      name: "#orderForm [name='name']",
      phone: "#orderForm [name='phone']",
      color: "#orderForm [name='color']",
      size: "#orderForm [name='size']",
      city: "#orderForm [name='city']",
      address: "#orderForm [name='address']",
    };

    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = $("#formStatus");
      status.textContent = "";

      const formData = new FormData(e.currentTarget);
      const name = String(formData.get("name") ?? "").trim();
      const phoneRaw = String(formData.get("phone") ?? "").trim();
      const phone = normalizeMoroccanPhone(phoneRaw);
      const color = String(formData.get("color") ?? "").trim();
      const size = String(formData.get("size") ?? "").trim();
      const city = String(formData.get("city") ?? "").trim();
      const address = String(formData.get("address") ?? "").trim();

      const missing = [];
      let firstInvalid = null;
      if (!name) {
        missing.push("Nom");
        if (!firstInvalid) firstInvalid = $(fieldMap.name);
      }
      if (!phone) {
        missing.push("Téléphone");
        if (!firstInvalid) firstInvalid = $(fieldMap.phone);
      }
      if (variantOptions.colors.length && !color) {
        missing.push("Couleur");
        if (!firstInvalid) firstInvalid = $(fieldMap.color);
      }
      if (variantOptions.sizes.length && !size) {
        missing.push("Taille");
        if (!firstInvalid) firstInvalid = $(fieldMap.size);
      }
      if (!city) {
        missing.push("Ville");
        if (!firstInvalid) firstInvalid = $(fieldMap.city);
      }
      if (!address) {
        missing.push("Adresse");
        if (!firstInvalid) firstInvalid = $(fieldMap.address);
      }
      if (missing.length) {
        status.textContent =
          missing.includes("Téléphone") && phoneRaw && !phone
            ? "Numéro invalide. Utilisez le format 06 ou 07 suivi de 8 chiffres."
            : `Veuillez remplir : ${missing.join(", ")}`;
        if (firstInvalid) {
          firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
          firstInvalid.focus?.();
        }
        return;
      }

      const pack = getSelectedPack();
      const phoneFormatted = phone ? `0${phone}` : "";
      const url = buildWhatsAppUrl({
        name,
        phone: phoneFormatted,
        color,
        size,
        city,
        address,
        pack,
      });
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
        status.textContent = "WhatsApp ouvert pour envoyer la commande.";
        trackEvent("form_submit_success", {
          packId: pack?.id ?? "",
          color,
          size,
          city,
        });
      } else {
        status.textContent = "Impossible d’ouvrir WhatsApp: numéro WhatsApp non configuré dans config.js.";
        trackEvent("form_submit_failed", { reason: "whatsapp_not_configured" });
      }

      updateSummary();
    });
  };

  const buildWhatsAppUrl = ({ preview = false, name, phone, color, size, city, address, pack } = {}) => {
    const number = String(config?.order?.contact?.whatsappNumber ?? "").trim();
    if (!number || number.includes("000000")) return null;

    const selected = pack ?? getSelectedPack();
    let productTotal = typeof selected?.price === "number" ? selected.price : 0;
    const delivery = city && typeof window.SENDIT_LOOKUP === "function" ? window.SENDIT_LOOKUP(city) : null;
    const deliveryFee = delivery?.price ?? 0;
    const totalAmount = productTotal + deliveryFee;
    const total = totalAmount > 0 ? formatMoney(totalAmount) : "";

    const productName = config?.product?.name ?? "";

    const lines = [];
    lines.push("Bonjour, je souhaite passer commande :");
    lines.push(`Produit : ${productName}`);
    lines.push(`Pack : ${selected?.title ?? ""}`);
    if (color) lines.push(`Couleur : ${color}`);
    if (size) lines.push(`Taille : ${size}`);
    if (total) {
      lines.push(`Prix : ${total}`);
      if (deliveryFee > 0) lines.push(`(dont livraison : ${formatMoney(deliveryFee)} • ${delivery?.delais ?? ""})`);
    }

    if (!preview) {
      lines.push("");
      lines.push(`Nom : ${name}`);
      lines.push(`Téléphone : ${phone}`);
      lines.push(`Ville : ${city}`);
      lines.push(`Adresse : ${address}`);
    } else {
      lines.push("");
      lines.push("— (message test) —");
    }

    const message = lines.join("\n");
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${encodeURIComponent(number)}?text=${encoded}`;
  };

  const renderFooter = () => {
    const brandEl = $("#footerBrand");
    const displayPhone = config?.order?.contact?.displayPhone;
    const phoneNum = config?.order?.contact?.phone;
    brandEl.textContent = config?.brand?.storeName ?? "";
    if (displayPhone && phoneNum) {
      const link = document.createElement("a");
      link.href = `tel:${phoneNum.replace(/\s/g, "")}`;
      link.className = "footer__phone";
      link.textContent = displayPhone;
      brandEl.appendChild(document.createTextNode(" • "));
      brandEl.appendChild(link);
    }
    const legal = $("#legal");
    const year = config?.legal?.year ?? new Date().getFullYear();
    const store = config?.brand?.storeName ?? "";
    const companyLine = (config?.legal?.companyLine ?? "")
      .replaceAll("{year}", String(year))
      .replaceAll("{store}", store);
    const disclaimerLine = config?.legal?.disclaimerLine ?? "";
    legal.textContent = [companyLine, disclaimerLine].filter(Boolean).join(" • ");

    const summaryBadges = $("#summaryBadges");
    summaryBadges.innerHTML = "";
    for (const item of config?.trustBar ?? []) {
      const pill = document.createElement("span");
      pill.className = "pill pill--dark";
      pill.textContent = item.text ?? "";
      summaryBadges.append(pill);
    }
  };

  const bindPolicy = () => {
    const modal = $("#policyModal");
    const open = $("#openPolicy");
    const close = $("#closePolicy");
    const body = $("#policyBody");
    if (!modal || !open || !close || !body) return;

    body.innerHTML = config?.sections?.policyHtml ?? "";
    open.addEventListener("click", () => {
      trackEvent("policy_open");
      modal.showModal();
    });
    close.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  };

  const startCountdown = () => {
    const label = $("#countdownLabel");
    const timeEl = $("#countdownTime");
    if (!label || !timeEl) return;

    label.textContent =
      config?.sections?.countdownLabel ?? "Offre se termine dans";

    const hours = config?.countdown?.hours ?? 2;
    const endsAt = Date.now() + hours * 60 * 60 * 1000;

    const tick = () => {
      const ms = Math.max(0, endsAt - Date.now());
      const totalSeconds = Math.floor(ms / 1000);
      const h = Math.floor(totalSeconds / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      const s = totalSeconds % 60;
      timeEl.textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(
        2,
        "0",
      )}:${String(s).padStart(2, "0")}`;
    };

    tick();
    setInterval(tick, 1000);
  };

  const applyBrandColors = () => {
    const accent = config?.brand?.accent;
    const accent2 = config?.brand?.accent2;
    if (accent) document.documentElement.style.setProperty("--brand", accent);
    if (accent2) document.documentElement.style.setProperty("--brand-2", accent2);
  };

  const initFormIcons = () => {
    $$(".field--with-icon[data-icon]").forEach((label) => {
      const wrap = label.querySelector(".field__icon-wrap");
      const iconName = label.dataset.icon;
      if (wrap && iconName) {
        const svg = iconSvg(iconName);
        if (svg) wrap.innerHTML = svg;
      }
    });
  };

  const initSenditDelivery = () => {
    const select = $("#cityInput");
    const cities = window.SENDIT_CITIES;
    if (select && Array.isArray(cities)) {
      const opts = cities.map((c) => `<option value="${escapeText(c)}">${escapeText(c)}</option>`).join("");
      select.innerHTML = `<option value="" disabled selected>${escapeText(t("placeholderCity", "Choisir la ville"))}</option>${opts}`;
    }
  };

  const initFormLabels = () => {
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const text = t(key, el.textContent.trim());
      if (text) el.textContent = text;
    });
  };

  applyLocale();
  setMeta();
  applyBrandColors();
  renderTrustBar();
  renderHero();
  renderBenefitsHow();
  renderColorSwatches();
  renderProductDetails();
  renderGuarantee();
  renderTestimonials();
  renderFaq();
  renderOrder();
  initSenditDelivery();
  initFormIcons();
  initFormLabels();
  renderFooter();
  bindActions();
  bindPolicy();
  startCountdown();

  // Optional: open first FAQ on load for small screens
  if (window.matchMedia?.("(max-width: 520px)")?.matches) {
    const first = $$("details")[0];
    if (first) first.open = true;
  }
})();
