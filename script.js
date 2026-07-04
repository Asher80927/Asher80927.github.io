document.documentElement.classList.add("js");

const translations = {
  en: {
    metaTitle: "G-Net | Foreign Trade Website Demo",
    metaDescription: "A modern B2B foreign trade enterprise website and product inquiry demo built for WordPress-style independent sites.",
    "brand.tagline": "B2B sourcing and export",
    "nav.products": "Products",
    "nav.solutions": "Solutions",
    "nav.capability": "Capability",
    "nav.markets": "Markets",
    "cta.sendInquiry": "Send Inquiry",
    "cta.quote": "Request a Quote",
    "cta.products": "View Products",
    "hero.eyebrow": "WordPress B2B Inquiry Site Demo",
    "hero.title": "Build a credible export website that turns buyers into inquiries.",
    "hero.copy": "G-Net presents a modern foreign trade website structure for manufacturers, sourcing teams, and wholesale suppliers who need product visibility, multilingual reach, and fast buyer communication.",
    "hero.badgeOem": "OEM support",
    "hero.badgeLanguage": "Multilingual ready",
    "hero.badgeSeo": "SEO structure",
    "hero.flowTitle": "Buyer response flow",
    "hero.reply": "Reply",
    "hero.markets": "Markets",
    "hero.steps": "Steps",
    "metrics.years": "Years export support",
    "metrics.markets": "Target markets",
    "metrics.skus": "Product SKUs",
    "metrics.response": "Inquiry response",
    "categories.eyebrow": "Product categories",
    "categories.title": "Structured product catalogs for faster buyer decisions.",
    "categories.copy": "Categories can be replaced with each client's real catalog, product parameters, certificates, downloads, and inquiry paths.",
    "categories.card1Title": "Machinery Parts",
    "categories.card1Copy": "Precision components, replacement parts, and custom assemblies.",
    "categories.card2Title": "Home Improvement",
    "categories.card2Copy": "Hardware, fixtures, storage, and project-ready supply ranges.",
    "categories.card3Title": "Electronics Accessories",
    "categories.card3Copy": "Cables, adapters, housings, and consumer accessory lines.",
    "categories.card4Title": "Packaging",
    "categories.card4Copy": "Retail packaging, shipping cartons, labels, and custom formats.",
    "categories.card5Title": "Custom Sourcing",
    "categories.card5Copy": "Supplier matching, sample coordination, and bulk order support.",
    "products.eyebrow": "Featured products",
    "products.title": "Inquiry-ready product blocks.",
    "products.copy": "Each product card is designed for WordPress or WooCommerce migration with SKU, MOQ, material, application, and direct inquiry buttons.",
    "products.card1Eyebrow": "Industrial",
    "products.card1Title": "Aluminum CNC Housing",
    "products.card1Copy": "Custom finish, tight tolerance, sample-ready production.",
    "products.card1Cta": "Ask for specs",
    "products.card2Eyebrow": "Packaging",
    "products.card2Title": "Retail Gift Box Set",
    "products.card2Copy": "Rigid box, insert tray, custom print and export carton.",
    "products.card2Cta": "Get quotation",
    "products.card3Eyebrow": "Accessories",
    "products.card3Title": "USB-C Cable Range",
    "products.card3Copy": "Multiple lengths, private label packaging, bulk wholesale.",
    "products.card3Cta": "Send inquiry",
    "solutions.eyebrow": "Solutions",
    "solutions.title": "From product request to export-ready delivery.",
    "solutions.copy": "The page can present a clear service path for clients who sell complex products and need overseas buyers to trust their process.",
    "solutions.card1Title": "OEM and private label",
    "solutions.card1Copy": "Specification review, sample planning, packaging adaptation, and brand-ready supply.",
    "solutions.card2Title": "Wholesale programs",
    "solutions.card2Copy": "MOQ planning, price tier presentation, repeat order workflows, and distributor support.",
    "solutions.card3Title": "Quality coordination",
    "solutions.card3Copy": "Inspection checkpoints, documentation requests, factory photos, and pre-shipment review.",
    "solutions.card4Title": "Logistics support",
    "solutions.card4Copy": "Export packing, shipping coordination, documents, and buyer communication milestones.",
    "company.eyebrow": "Company capability",
    "company.title": "A professional site structure for trust, proof, and conversion.",
    "company.copy": "This demo balances brand credibility with practical inquiry paths. It can become a WordPress homepage, product archive, product detail page, and contact flow using Astra, Blocksy, Kadence, or a licensed premium theme.",
    "company.step1": "Receive buyer requirements and target market details.",
    "company.step2": "Match product options, MOQ, samples, and packaging requirements.",
    "company.step3": "Confirm specifications, pricing window, and delivery route.",
    "company.step4": "Coordinate inspection, export documents, and shipment updates.",
    "markets.eyebrow": "Global markets",
    "markets.title": "Multilingual structure for international buyers.",
    "markets.copy": "The language selector can later connect to WordPress multilingual plugins, localized SEO titles, and dedicated market pages.",
    "markets.en": "Global English",
    "markets.es": "Latin America",
    "markets.fr": "Europe and Africa",
    "markets.ar": "Middle East",
    "cases.eyebrow": "Proof points",
    "cases.title": "Case-style content clients can replace with real projects.",
    "cases.card1Eyebrow": "Distributor catalog rebuild",
    "cases.card1Title": "Product structure reduced quote confusion and improved response quality.",
    "cases.card2Eyebrow": "OEM packaging project",
    "cases.card2Title": "Clear sample flow helped a buyer compare options before placing a trial order.",
    "cases.card3Eyebrow": "Multilingual market page",
    "cases.card3Title": "Localized content supported traffic from new regional search queries.",
    "faq.title": "Questions buyers usually ask.",
    "faq.q1": "Can products be customized for our market?",
    "faq.a1": "Yes. The site can present OEM options, packaging choices, specification documents, and sample request steps.",
    "faq.q2": "Can this become a WooCommerce website later?",
    "faq.a2": "Yes. Product cards can be migrated into WooCommerce product archives, inquiry buttons, quote forms, or checkout flows.",
    "faq.q3": "Does the structure support SEO?",
    "faq.a3": "Yes. The layout supports clear headings, category pages, product pages, FAQ content, internal links, and multilingual metadata.",
    "inquiry.eyebrow": "Start a project",
    "inquiry.title": "Send your product requirements.",
    "inquiry.copy": "This form is a front-end demo. In WordPress, it can connect to email notifications, CRM tools, WhatsApp links, or quote request plugins.",
    "form.company": "Company",
    "form.companyPlaceholder": "Your company name",
    "form.email": "Email",
    "form.interest": "Product interest",
    "form.market": "Target market",
    "form.marketPlaceholder": "United States, EU, Middle East...",
    "form.message": "Message",
    "form.messagePlaceholder": "Tell us your product, quantity, specs, and timeline.",
    "form.submit": "Submit Inquiry",
    "form.success": "Thank you. Your demo inquiry has been captured on this page.",
    "footer.copy": "WordPress foreign trade inquiry site demo",
    "footer.contact": "Contact"
  },
  "zh-CN": {
    metaTitle: "G-Net | 外贸企业官网与产品询盘站样板",
    metaDescription: "适用于 WordPress 外贸独立站的现代 B2B 企业官网与产品询盘页面样板。",
    "brand.tagline": "B2B 采购与出口服务",
    "nav.products": "产品",
    "nav.solutions": "解决方案",
    "nav.capability": "企业能力",
    "nav.markets": "目标市场",
    "cta.sendInquiry": "发送询盘",
    "cta.quote": "获取报价",
    "cta.products": "查看产品",
    "hero.eyebrow": "WordPress 外贸询盘站样板",
    "hero.title": "打造可信赖的外贸官网，把海外访客转化为有效询盘。",
    "hero.copy": "G-Net 展示了一套适合制造商、供应链团队和批发供应商的现代外贸网站结构，兼顾产品展示、多语言触达和快速买家沟通。",
    "hero.badgeOem": "OEM 支持",
    "hero.badgeLanguage": "多语言就绪",
    "hero.badgeSeo": "SEO 结构",
    "hero.flowTitle": "买家响应流程",
    "hero.reply": "回复",
    "hero.markets": "市场",
    "hero.steps": "步骤",
    "metrics.years": "出口服务经验",
    "metrics.markets": "目标市场",
    "metrics.skus": "产品 SKU",
    "metrics.response": "询盘响应",
    "categories.eyebrow": "产品分类",
    "categories.title": "清晰的产品目录结构，帮助买家更快做出判断。",
    "categories.copy": "分类可替换为客户真实目录、产品参数、证书资料、下载文件和询盘路径。",
    "categories.card1Title": "机械零部件",
    "categories.card1Copy": "精密组件、替换零件和定制装配方案。",
    "categories.card2Title": "家居建材",
    "categories.card2Copy": "五金、固定件、收纳和项目型供应产品线。",
    "categories.card3Title": "电子配件",
    "categories.card3Copy": "线材、转接器、外壳和消费类配件系列。",
    "categories.card4Title": "包装定制",
    "categories.card4Copy": "零售包装、运输纸箱、标签和定制版型。",
    "categories.card5Title": "定制采购",
    "categories.card5Copy": "供应商匹配、样品协调和批量订单支持。",
    "products.eyebrow": "精选产品",
    "products.title": "面向询盘转化的产品模块。",
    "products.copy": "每张产品卡都可迁移到 WordPress 或 WooCommerce，承载 SKU、MOQ、材质、应用场景和直接询盘按钮。",
    "products.card1Eyebrow": "工业",
    "products.card1Title": "铝合金 CNC 外壳",
    "products.card1Copy": "支持定制表面处理、高精度公差和样品生产。",
    "products.card1Cta": "索取参数",
    "products.card2Eyebrow": "包装",
    "products.card2Title": "零售礼盒套装",
    "products.card2Copy": "硬盒、内托、定制印刷和出口外箱方案。",
    "products.card2Cta": "获取报价",
    "products.card3Eyebrow": "配件",
    "products.card3Title": "USB-C 线材系列",
    "products.card3Copy": "多长度规格、私标包装和批发供货。",
    "products.card3Cta": "发送询盘",
    "solutions.eyebrow": "解决方案",
    "solutions.title": "从产品需求到出口交付的完整路径。",
    "solutions.copy": "页面可以为复杂产品客户呈现清晰服务流程，让海外买家更容易理解并信任交付能力。",
    "solutions.card1Title": "OEM 与私标",
    "solutions.card1Copy": "规格评估、样品规划、包装适配和品牌化供应。",
    "solutions.card2Title": "批发合作",
    "solutions.card2Copy": "MOQ 规划、阶梯报价、复购流程和经销商支持。",
    "solutions.card3Title": "质量协同",
    "solutions.card3Copy": "检验节点、资料请求、工厂图片和出货前审核。",
    "solutions.card4Title": "物流支持",
    "solutions.card4Copy": "出口包装、运输协调、单证资料和买家沟通节点。",
    "company.eyebrow": "企业能力",
    "company.title": "用于建立信任、展示证明和提升转化的网站结构。",
    "company.copy": "这个样板兼顾品牌可信度和实际询盘路径，可基于 Astra、Blocksy、Kadence 或正版高级主题，扩展为 WordPress 首页、产品列表、产品详情页和联系流程。",
    "company.step1": "接收买家需求和目标市场信息。",
    "company.step2": "匹配产品方案、MOQ、样品和包装要求。",
    "company.step3": "确认规格、报价区间和交付路线。",
    "company.step4": "协调检验、出口单证和发货进度更新。",
    "markets.eyebrow": "全球市场",
    "markets.title": "面向国际买家的多语言内容结构。",
    "markets.copy": "语言切换后续可接入 WordPress 多语言插件、本地化 SEO 标题和区域市场落地页。",
    "markets.en": "全球英语市场",
    "markets.es": "拉美市场",
    "markets.fr": "欧洲与非洲",
    "markets.ar": "中东市场",
    "cases.eyebrow": "案例证明",
    "cases.title": "可替换为真实项目的案例式内容。",
    "cases.card1Eyebrow": "经销商目录重建",
    "cases.card1Title": "产品结构减少报价沟通误差，提升询盘质量。",
    "cases.card2Eyebrow": "OEM 包装项目",
    "cases.card2Title": "清晰样品流程帮助买家在试单前比较方案。",
    "cases.card3Eyebrow": "多语言市场页",
    "cases.card3Title": "本地化内容支持新的区域搜索流量。",
    "faq.title": "买家常见问题。",
    "faq.q1": "产品能否按目标市场定制？",
    "faq.a1": "可以。网站可以展示 OEM 选项、包装选择、规格文件和样品申请步骤。",
    "faq.q2": "后续可以改造成 WooCommerce 商城吗？",
    "faq.a2": "可以。产品卡可以迁移为 WooCommerce 产品列表、询盘按钮、报价表单或结账流程。",
    "faq.q3": "这个结构是否支持 SEO？",
    "faq.a3": "支持。页面包含清晰标题、分类页、产品页、FAQ、内部链接和多语言元信息结构。",
    "inquiry.eyebrow": "启动项目",
    "inquiry.title": "发送你的产品需求。",
    "inquiry.copy": "该表单是前端演示。在 WordPress 中可连接邮件通知、CRM、WhatsApp 链接或报价请求插件。",
    "form.company": "公司名称",
    "form.companyPlaceholder": "请输入公司名称",
    "form.email": "邮箱",
    "form.interest": "感兴趣产品",
    "form.market": "目标市场",
    "form.marketPlaceholder": "美国、欧盟、中东等",
    "form.message": "需求说明",
    "form.messagePlaceholder": "请说明产品、数量、规格和时间计划。",
    "form.submit": "提交询盘",
    "form.success": "谢谢，你的演示询盘已在页面中模拟提交。",
    "footer.copy": "WordPress 外贸询盘站样板",
    "footer.contact": "联系"
  }
};

const state = {
  currentLang: "en",
  formBusy: false
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function getText(key, lang = state.currentLang) {
  return translations[lang]?.[key] || translations.en[key] || "";
}

function refreshOpenFaqHeights() {
  document.querySelectorAll(".faq-item[open] .faq-content").forEach((content) => {
    content.style.maxHeight = `${content.scrollHeight}px`;
  });
}

function applyTranslations(lang) {
  const nextLang = translations[lang] ? lang : "en";
  state.currentLang = nextLang;
  document.documentElement.lang = nextLang;
  document.title = getText("metaTitle", nextLang);
  document.querySelector('meta[name="description"]')?.setAttribute("content", getText("metaDescription", nextLang));

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const translated = getText(node.dataset.i18n, nextLang);
    if (translated) node.textContent = translated;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const translated = getText(node.dataset.i18nPlaceholder, nextLang);
    if (translated) node.setAttribute("placeholder", translated);
  });

  document.querySelectorAll("[data-lang-switcher]").forEach((select) => {
    select.value = nextLang;
  });

  refreshOpenFaqHeights();
}

function setupLanguageSwitchers() {
  document.querySelectorAll("[data-lang-switcher]").forEach((select) => {
    select.addEventListener("change", (event) => {
      applyTranslations(event.target.value);
    });
  });
}

function easeOutCubic(progress) {
  return 1 - Math.pow(1 - progress, 3);
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target || 0);
  const suffix = counter.dataset.suffix || "";
  const duration = prefersReducedMotion ? 1 : 1500;
  const startedAt = performance.now();

  function renderFrame(now) {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = easeOutCubic(progress);
    counter.textContent = `${Math.round(target * eased)}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(renderFrame);
      return;
    }

    counter.textContent = `${target}${suffix}`;
  }

  requestAnimationFrame(renderFrame);
}

function revealGroup(group) {
  group.querySelectorAll(".reveal-item").forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${index * 100}ms`);
    item.classList.add("is-visible");
  });
}

function setupViewportEffects() {
  const metrics = document.querySelector("#metrics");
  const revealGroups = document.querySelectorAll("[data-reveal-group]");

  document.querySelectorAll("[data-counter]").forEach((counter) => {
    counter.textContent = `0${counter.dataset.suffix || ""}`;
  });

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-counter]").forEach(animateCounter);
    revealGroups.forEach(revealGroup);
    return;
  }

  const viewportObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      if (entry.target.id === "metrics") {
        entry.target.querySelectorAll("[data-counter]").forEach(animateCounter);
      } else {
        revealGroup(entry.target);
      }

      observer.unobserve(entry.target);
    });
  }, {
    root: null,
    rootMargin: "0px 0px -15% 0px",
    threshold: 0.16
  });

  if (metrics) viewportObserver.observe(metrics);
  revealGroups.forEach((group) => viewportObserver.observe(group));
}

function closeMobileMenu(menuButton, mobilePanel) {
  menuButton.setAttribute("aria-expanded", "false");
  mobilePanel.dataset.open = "false";
  mobilePanel.setAttribute("aria-hidden", "true");
}

function setupMobileMenu() {
  const menuButton = document.querySelector("[data-mobile-menu]");
  const mobilePanel = document.querySelector("[data-mobile-panel]");

  if (!menuButton || !mobilePanel) return;

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    mobilePanel.dataset.open = String(!isOpen);
    mobilePanel.setAttribute("aria-hidden", String(isOpen));
  });

  mobilePanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMobileMenu(menuButton, mobilePanel));
  });
}

function setupInquiryForm() {
  const inquiryForm = document.querySelector("[data-inquiry-form]");
  const successMessage = document.querySelector("[data-form-success]");
  const submitButton = inquiryForm?.querySelector("[data-submit-label]");

  if (!inquiryForm || !successMessage || !submitButton) return;

  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.formBusy) return;

    state.formBusy = true;
    successMessage.classList.add("hidden");
    submitButton.disabled = true;
    submitButton.innerHTML = '<span class="loading-spinner" aria-hidden="true"></span><span>Sending...</span>';

    window.setTimeout(() => {
      inquiryForm.reset();
      submitButton.disabled = false;
      submitButton.innerHTML = '<span data-i18n="form.submit">Submit Inquiry</span>';
      applyTranslations(state.currentLang);
      successMessage.classList.remove("hidden");
      successMessage.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion ? "auto" : "smooth" });
      state.formBusy = false;
    }, 1500);
  });
}

function setFaqPanelHeight(content, isOpening) {
  content.style.maxHeight = isOpening ? `${content.scrollHeight}px` : "0px";
  content.style.opacity = isOpening ? "1" : "0";
}

function setupSmoothFaq() {
  document.querySelectorAll(".faq-item").forEach((details) => {
    const summary = details.querySelector("summary");
    const content = details.querySelector(".faq-content");
    if (!summary || !content) return;

    summary.setAttribute("aria-expanded", String(details.open));
    if (details.open) {
      setFaqPanelHeight(content, true);
    }

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      if (details.dataset.animating === "true") return;

      const isOpen = details.open;
      details.dataset.animating = "true";
      summary.setAttribute("aria-expanded", String(!isOpen));

      if (isOpen) {
        content.style.maxHeight = `${content.scrollHeight}px`;
        requestAnimationFrame(() => setFaqPanelHeight(content, false));
      } else {
        details.open = true;
        content.style.maxHeight = "0px";
        content.style.opacity = "0";
        requestAnimationFrame(() => setFaqPanelHeight(content, true));
      }

      const finish = () => {
        if (isOpen) details.open = false;
        details.dataset.animating = "false";
        content.removeEventListener("transitionend", finish);
      };

      content.addEventListener("transitionend", finish);
    });
  });
}

function init() {
  setupLanguageSwitchers();
  setupViewportEffects();
  setupMobileMenu();
  setupInquiryForm();
  setupSmoothFaq();
  applyTranslations("en");
}

init();
