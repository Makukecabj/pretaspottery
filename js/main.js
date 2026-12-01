/* ========================================
   Landing Page Generator - Main JS
   Generic template - works with config.json
   ======================================== */

const ICONS = {
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10.5 12 4l9 6.5M5 9v10h14V9M9 19v-6h6v6"/></svg>',
    kitchen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 21V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v12M4 21h16M8 21v-6h8v6"/></svg>',
    tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8 13c1 1.5 2.3 2 4 2s3-.5 4-2M9 9h.01M15 9h.01"/></svg>',
    grill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 18v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M4 18h16M6 10V6h4v4"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8.5a16 16 0 0 1 20 0M5.5 12a11 11 0 0 1 13 0M9 15.5a6 6 0 0 1 6 0M12 19h.01"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>',
    instagram: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
    facebook: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 9h3V6h-3a3 3 0 0 0-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9a1 1 0 0 1 1-1z"/></svg>',
    whatsapp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20l1.1-5.4A8.5 8.5 0 1 1 21 11.5Z"/></svg>',
    tiktok: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    location: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    truck: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    card: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
    group: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    trust: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 21h10a4 4 0 0 0 4-4v-1H3v1a4 4 0 0 0 4 4Z"/><path d="M5 16c0-3 2-5 7-5s7 2 7 5"/><path d="M12 8V6M10 6h4"/></svg>',
    wheel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3"/></svg>',
    kiln: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 15c0-2 1-3 2-4M12 15c0-3 1-4 2-5M16 15c0-2 1-3 2-4"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8ZM12 8s2-5 4.5-3.5S15 8 12 8Z"/></svg>',
};

const TRUST_ICONS = [ICONS.pin, ICONS.star, ICONS.trust];

const I18N = {
    es: {
        nav_about: "Nuestra historia",
        nav_amenities: "Qué ofrecemos",
        nav_gallery: "Galería",
        nav_pricing: "Precios",
        nav_faq: "Preguntas",
        nav_location: "Ubicación",
        nav_cta: "Consultar",
        hero_cta: "Consultar por WhatsApp",
        hero_scroll: "Deslizá para conocer",
        about_eyebrow: "Nuestra historia",
        amenities_eyebrow: "Qué ofrecemos",
        amenities_title: "Decoraciones y cursos",
        amenities_wifi_label: "Arcilla",
        amenities_wifi_desc: "Trabajamos con arcilla de alta calidad.",
        gallery_eyebrow: "Galería",
        gallery_title_prefix: "Conocé cada pieza",
        faq_eyebrow: "Preguntas frecuentes",
        faq_title: "Lo que más nos preguntan",
        loc_eyebrow: "Cómo llegar",
        loc_highlights_title: "Talleres cerca",
        loc_maps_btn: "Ver en Google Maps",
        contact_whatsapp_title: "Consultar taller",
        contact_whatsapp_desc: "Respondemos en el día. Contanos qué buscás: una pieza o un curso.",
        contact_whatsapp_btn: "Escribir por WhatsApp",
        contact_email_title: "Escribinos un email",
        contact_email_desc: "Para consultas grupales, eventos o cursos completos.",
        foot_nav: "Navegación",
        mobile_bar: "Consultar taller",
        lang_btn: "EN",
    },
    en: {
        nav_about: "About us",
        nav_amenities: "What we offer",
        nav_gallery: "Gallery",
        nav_pricing: "Pricing",
        nav_faq: "FAQ",
        nav_location: "Location",
        nav_cta: "Inquire",
        hero_cta: "Inquire via WhatsApp",
        hero_scroll: "Scroll to learn more",
        about_eyebrow: "Our story",
        amenities_eyebrow: "What we offer",
        amenities_title: "Decorations and courses",
        amenities_wifi_label: "Clay",
        amenities_wifi_desc: "We work with high-quality clay.",
        gallery_eyebrow: "Gallery",
        gallery_title_prefix: "Explore every piece",
        faq_eyebrow: "Frequently asked questions",
        faq_title: "What people ask us the most",
        loc_eyebrow: "How to get here",
        loc_highlights_title: "Nearby workshops",
        loc_maps_btn: "Open in Google Maps",
        contact_whatsapp_title: "Inquire workshop",
        contact_whatsapp_desc: "We reply the same day. Tell us what you're looking for: a piece or a course.",
        contact_whatsapp_btn: "Write on WhatsApp",
        contact_email_title: "Send us an email",
        contact_email_desc: "For group inquiries, events, or full courses.",
        foot_nav: "Navigation",
        mobile_bar: "Inquire workshop",
        lang_btn: "ES",
    }
};

let currentLang = localStorage.getItem('lang') || 'es';
let currentTheme = localStorage.getItem('theme') || 'light';
let savedConfig = null;
let lbItems = [];
let lbIndex = 0;

function el(id) { return document.getElementById(id); }

function t(key) { return (I18N[currentLang] || I18N.es)[key] || key; }

function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function safeHtml(str) {
    if (str == null) return '';
    const allowed = ['br', 'b', 'i', 'em', 'strong'];
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/&lt;(\/?)(\w+)([^&]*?)&gt;/gi, (match, slash, tag, attrs) => {
            return allowed.includes(tag.toLowerCase()) ? `<${slash}${tag}${attrs}>` : match;
        });
}

function deepMerge(base, override) {
    if (!override) return base;
    const result = Array.isArray(base) ? [...base] : { ...base };
    for (const key of Object.keys(override)) {
        if (override[key] && typeof override[key] === 'object' && !Array.isArray(override[key]) && base[key] && typeof base[key] === 'object' && !Array.isArray(base[key])) {
            result[key] = deepMerge(base[key], override[key]);
        } else {
            result[key] = override[key];
        }
    }
    return result;
}

function getLocalizedConfig(c) {
    if (currentLang === 'es' || !c.i18n || !c.i18n[currentLang]) return c;
    return deepMerge(c, c.i18n[currentLang]);
}

function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const sun = document.getElementById('theme-icon-sun');
    const moon = document.getElementById('theme-icon-moon');
    if (sun && moon) {
        sun.style.display = theme === 'dark' ? 'none' : 'block';
        moon.style.display = theme === 'dark' ? 'block' : 'none';
    }
}

function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang === 'es' ? 'es-AR' : 'en';
    if (savedConfig) render(savedConfig);
}

function toggleTheme() { applyTheme(currentTheme === 'dark' ? 'light' : 'dark'); }
function toggleLang() { applyLang(currentLang === 'es' ? 'en' : 'es'); }

function openLightbox(idx) {
    lbIndex = idx;
    updateLightbox();
    el('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    el('lightbox').classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightbox() {
    const item = lbItems[lbIndex];
    const content = el('lb-content');
    if (item.type === 'video') {
        content.innerHTML = '<video controls autoplay style="max-width:100%;max-height:85vh;border-radius:8px;"><source src="' + escapeHtml(item.src) + '" type="video/mp4"></video>';
    } else {
        content.innerHTML = '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.alt || '') + '">';
    }
    el('lb-counter').textContent = (lbIndex + 1) + ' / ' + lbItems.length;
}

function prevSlide() { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; updateLightbox(); }
function nextSlide() { lbIndex = (lbIndex + 1) % lbItems.length; updateLightbox(); }

function setMeta(prop, id, value) {
    if (id) { const e = document.getElementById(id); if (e) e.setAttribute('content', value); }
    document.querySelector(`meta[property="${prop}"]`)?.setAttribute('content', value);
}

async function loadConfig() {
    if (window.__CONFIG) return window.__CONFIG;
    try {
        const resp = await fetch('config.json');
        if (!resp.ok) throw new Error('not found');
        return await resp.json();
    } catch (e) {
        document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:Manrope,sans-serif;text-align:center;padding:40px;"><div><h1 style="font-family:Fraunces,serif;margin-bottom:16px;">Error: config no encontrado</h1><p style="color:#5C6660;">Asegurate de que <code>config-data.js</code> o <code>config.json</code> estén en la misma carpeta que index.html.</p></div></div>';
        return null;
    }
}

function render(c) {
    const lc = getLocalizedConfig(c);
    const b = lc.business || {};
    const h = lc.hero || {};
    const loc = lc.location || {};
    const con = lc.contact || {};
    const soc = lc.social || {};
    const ab = lc.about || {};
    const g = lc.gallery || {};
    const pr = lc.pricing || {};
    const ft = lc.footer || {};
    const waName = b.short_name || b.name || '';
    const waMsg = currentLang === 'en'
        ? encodeURIComponent(`Hi ${waName}! I'd like to inquire about your ceramic pieces and courses.`)
        : encodeURIComponent(`Hola ${waName}! Quería consultar por las piezas de cerámica y los cursos.`);
    let waLink = '#';
    if (con.whatsapp) {
        if (/^https?:\/\//.test(con.whatsapp)) {
            waLink = `${con.whatsapp}?text=${waMsg}`;
        } else {
            waLink = `https://wa.me/${con.whatsapp}?text=${waMsg}`;
        }
    }

    document.title = `${b.name || ''} | ${b.category || ''}`;
    setMeta('description', 'meta-description', b.description || '');
    setMeta('og:title', 'og-title', `${b.name || ''} | ${b.category || ''}`);
    setMeta('og:description', 'og-description', b.description || '');
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink && !canonicalLink.href) {
        canonicalLink.href = window.location.origin + window.location.pathname;
    }
    const ogImage = (g.images && g.images[0] && g.images[0].src) || h.poster || '';
    if (ogImage) {
        const fullUrl = ogImage.startsWith('http') ? ogImage : `${window.location.origin}/${ogImage}`;
        setMeta('og:image', 'og-image', fullUrl);
        setMeta('twitter:image', 'twitter-image', fullUrl);
    }

    if (c.schema_ld) {
        el('schema-json').textContent = JSON.stringify(c.schema_ld);
    }

    const navName = b.name || b.short_name || '';
    const navShortName = b.short_name || navName;
    const navLogo = el('nav-logo');
    navLogo.innerHTML = `<span class="logo-full">${escapeHtml(navName)}</span><span class="logo-short">${escapeHtml(navShortName)}</span>`;
    navLogo.setAttribute('aria-label', navName);
    navLogo.setAttribute('title', navName);
    el('splash-logo').textContent = b.short_name || b.name || '';
    el('foot-logo').textContent = b.name || b.short_name || '';
    el('nav-cta').href = waLink;
    el('nav-cta').textContent = t('nav_cta');
    el('hero-video-src').src = h.video || '';
    el('hero-video').poster = h.poster || '';
    const heroSection = document.querySelector('.hero');
    if (h.video) {
        el('hero-video').load();
        if (heroSection) heroSection.classList.remove('no-video');
    } else {
        el('hero-video').style.display = 'none';
        if (heroSection) heroSection.classList.add('no-video');
    }
    el('hero-eyebrow').textContent = h.eyebrow || '';
    // Hero title: use config title_line1/em/line2 if present, else "Welcome to [Name]"
    if (h.title_line1 || h.title_em || h.title_line2) {
        el('hero-title').innerHTML =
            (h.title_line1 ? `<span>${escapeHtml(h.title_line1)}</span> ` : '') +
            (h.title_em ? `<em>${escapeHtml(h.title_em)}</em> ` : '') +
            (h.title_line2 ? `<span>${escapeHtml(h.title_line2)}</span>` : '');
    } else {
        const welcomePrefix = currentLang === 'en' ? 'Welcome to ' : 'Bienvenido a ';
        el('hero-title').textContent = (welcomePrefix + (b.name || b.short_name || '')).trim();
    }
    // Hero subtitle: se traduce completo desde el config
    el('hero-subtitle').textContent = h.subtitle || '';

    const followers = b.followers || 0;
    const socialProofBadge = el('hero-social-proof');
    if (socialProofBadge) {
        if (followers >= 300) {
            const formatted = followers.toLocaleString(currentLang === 'en' ? 'en-US' : 'es-AR');
            el('hero-social-proof-text').textContent = currentLang === 'en'
                ? `+${formatted} followers on Instagram`
                : `+${formatted} seguidores en Instagram`;
            socialProofBadge.style.display = 'inline-flex';
        } else {
            socialProofBadge.style.display = 'none';
        }
    }

    el('hero-cta-primary').href = waLink;
    el('hero-cta-primary').textContent = t('hero_cta');
    el('hero-actions').querySelector('.btn-ghost').textContent = t('hero_scroll');
    el('hero-actions').querySelector('.btn-ghost').setAttribute('href', '#comodidades');
    document.querySelector('.scroll-cue').textContent = t('hero_scroll');

    const trustHtml = (lc.trust_bar || []).map((txt, i) =>
        `<div class="trust-item"><span class="trust-icon">${TRUST_ICONS[i % TRUST_ICONS.length]}</span><span>${escapeHtml(txt)}</span></div>`
    ).join('');
    el('trust-bar-inner').innerHTML = trustHtml;

    el('about-eyebrow').textContent = ab.eyebrow || t('about_eyebrow');
    el('about-title').textContent = ab.title || '';
    // About paragraphs: se traducen completos desde el config (getLocalizedConfig mergea)
    el('about-paragraphs').innerHTML = (ab.paragraphs || []).map(p => `<p style="color:var(--ink-soft);font-size:1.02rem;max-width:480px;margin-bottom:14px;">${safeHtml(p)}</p>`).join('');
    const photos = ab.photos || [];
    el('about-photos').innerHTML = photos.map((p, i) =>
        `<img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.alt || '')}" class="about-photo ${i === 0 ? 'p1' : 'p2'}">`
    ).join('');


    const amenitiesList = (lc.amenities && lc.amenities.length) ? lc.amenities : [
        { icon: 'wifi', title: t('amenities_wifi_label'), description: t('amenities_wifi_desc') }
    ];
    el('amenities-grid').innerHTML = amenitiesList.map(a =>
        `<div class="tag-card reveal">${ICONS[a.icon] ? `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${ICONS[a.icon].replace(/<svg[^>]*>/, '').replace('</svg>', '')}</svg>` : ''}<h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.description)}</p></div>`
    ).join('');

    el('gallery-title').textContent = `${t('gallery_title_prefix')}.`;
    const galleryEyebrow = el('gallery-eyebrow');
    if (galleryEyebrow) galleryEyebrow.style.display = 'none';
    let galleryHtml = '';
    lbItems = [];
    const galleryImages = g.images || [];
    galleryImages.forEach(img => {
        galleryHtml += `<div class="gallery-item reveal"><img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || '')}" loading="lazy"></div>`;
        lbItems.push({ type: 'image', src: img.src, alt: img.alt || '' });
    });
    // Videos removed from gallery - hero section uses the video background
    el('gallery-grid').innerHTML = galleryHtml;

    let carouselHtml = '<div class="carousel-main"><div class="carousel-slides" id="carousel-slides">';
    galleryImages.forEach((img, i) => {
        carouselHtml += `<div class="carousel-slide${i === 0 ? ' active' : ''}" data-idx="${i}" role="button" tabindex="${i === 0 ? '0' : '-1'}" aria-hidden="${i === 0 ? 'false' : 'true'}"><img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || '')}" loading="lazy"></div>`;
    });
    carouselHtml += '</div>';
    carouselHtml += '<button type="button" class="carousel-btn prev" id="carousel-prev" aria-label="Foto anterior">&#8249;</button>';
    carouselHtml += '<button type="button" class="carousel-btn next" id="carousel-next" aria-label="Foto siguiente">&#8250;</button>';
    carouselHtml += '<span class="carousel-counter" id="carousel-counter"></span>';
    carouselHtml += '</div><div class="carousel-dots" id="carousel-dots"></div><div class="carousel-thumbs" id="carousel-thumbs">';
    galleryImages.forEach((img, i) => {
        carouselHtml += `<button type="button" class="carousel-thumb${i === 0 ? ' active' : ''}" data-idx="${i}" aria-label="Ver foto ${i + 1}"><img src="${escapeHtml(img.src)}" alt="" loading="lazy"></button>`;
    });
    carouselHtml += '</div>';
    el('gallery-carousel').innerHTML = carouselHtml;

    setTimeout(() => {
        document.querySelectorAll('.gallery-item').forEach((item, i) => {
            item.style.cursor = 'pointer';
            item.addEventListener('click', () => openLightbox(i));
        });
    }, 100);

    el('pricing-amount').textContent = pr.amount || 'Consultar';
    el('pricing-period').textContent = pr.period || '';
    el('pricing-title').textContent = pr.title || '';
    el('pricing-cta').href = waLink;
    el('pricing-cta').textContent = pr.cta_text || t('nav_cta');
    const pricingSection = document.getElementById('precios');
    if (pricingSection) {
        const hasPrice = pr.amount && pr.amount !== 'Consultar' && pr.amount !== 'Ask us';
        pricingSection.style.display = hasPrice ? '' : 'none';
    }

    const faqItems = (lc.faq && lc.faq.length) ? lc.faq : [
        { question: currentLang === 'en' ? 'What do you make?' : '¿Qué hacen?', answer: currentLang === 'en' ? 'Handmade ceramic decorations and souvenirs.' : 'Decoraciones y regalitos hechos a mano en cerámica.' },
        { question: currentLang === 'en' ? 'Do you teach courses?' : '¿Dan cursos?', answer: currentLang === 'en' ? 'Yes, for all levels: molding, wheel-throwing and decoration.' : 'Sí, para todos los niveles: modelado, torneado y decoración.' },
        { question: currentLang === 'en' ? 'Do you make custom pieces?' : '¿Hacen piezas personalizadas?', answer: currentLang === 'en' ? 'Yes, tell us your idea and we will make it.' : 'Sí, contanos tu idea y la hacemos.' },
        { question: currentLang === 'en' ? 'How do I inquire?' : '¿Cómo consulto?', answer: currentLang === 'en' ? 'Message us on WhatsApp and we will reply right away.' : 'Escribinos por WhatsApp y te respondemos al toque.' },
        { question: currentLang === 'en' ? 'Where are you located?' : '¿Dónde están?', answer: currentLang === 'en' ? 'In Ayacucho, Buenos Aires.' : 'En Ayacucho, Buenos Aires.' }
    ];
    el('faq-list').innerHTML = faqItems.map(f =>
        `<div class="faq-item"><button class="faq-q"><span>${escapeHtml(f.question)}</span><span class="plus">+</span></button><div class="faq-a"><p>${escapeHtml(f.answer)}</p></div></div>`
    ).join('');

    const testimonials = (lc.testimonials || []).map(t => `
      <div class="testimonial-card">
        <div class="stars">${'★'.repeat(t.rating || 5)}${'☆'.repeat(5 - (t.rating || 5))}</div>
        <div class="quote">"${escapeHtml(t.text || t.quote || '')}"</div>
        <div class="author">— ${escapeHtml(t.author || '')}</div>
      </div>
    `).join('');
    const testimonialsSection = document.getElementById('testimonios');
    if (testimonials && lc.testimonials && lc.testimonials.length) {
        el('testimonials-grid').innerHTML = testimonials;
        if (testimonialsSection) testimonialsSection.style.display = '';
    } else {
        if (testimonialsSection) testimonialsSection.style.display = 'none';
    }

    const mapQuery = loc.map_query || '';
    const isCoast = /costa|mar|playa|beach/i.test(b.name + ' ' + (loc.district || '') + ' ' + (loc.city || ''));
    const locTitleSuffix = isCoast ? (currentLang === 'en' ? ', steps from the beach' : ', a metros de las playas') : (currentLang === 'en' ? ', our workshop' : ', nuestro taller');
    el('loc-eyebrow').textContent = t('loc_eyebrow');
    el('loc-title').textContent = `${loc.district || loc.city || ''}${locTitleSuffix}`.trim();
    el('loc-address').textContent = `${loc.address || ''}, ${loc.city || ''}`;
    el('loc-description').textContent = loc.description || '';
    const highlights = loc.highlights || [];
    const highlightsEl = el('loc-highlights');
    if (highlightsEl) {
        highlightsEl.innerHTML = highlights.length ? `<h4 style="font-family:'IBM Plex Mono',monospace;font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--gold-soft);margin-bottom:10px;">${t('loc_highlights_title')}</h4>` + highlights.map(h =>
            `<div class="loc-highlight">${ICONS[h.icon] ? ICONS[h.icon] : ''}<span>${escapeHtml(h.text)}</span></div>`
        ).join('') : '';
    }
    el('loc-maps-btn').href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`;
    el('loc-maps-btn').textContent = t('loc_maps_btn');
    const locMapContainer = document.querySelector('.map-embed');
    if (locMapContainer) {
        const existingOverlay = locMapContainer.querySelector('.map-overlay');
        if (existingOverlay) existingOverlay.style.display = 'none';
        const existingIframe = locMapContainer.querySelector('iframe');
        if (existingIframe) existingIframe.remove();
        const mapEmbedUrl = loc.map_embed || `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
        const mapIframe = document.createElement('iframe');
        mapIframe.src = mapEmbedUrl;
        mapIframe.width = '100%';
        mapIframe.height = '100%';
        mapIframe.style.border = '0';
        mapIframe.style.position = 'absolute';
        mapIframe.style.inset = '0';
        mapIframe.allowFullscreen = true;
        mapIframe.loading = 'lazy';
        mapIframe.referrerPolicy = 'no-referrer-when-downgrade';
        locMapContainer.appendChild(mapIframe);
        const locText = currentLang === 'en' ? 'View location' : 'Ver ubicación';
        el('loc-map-text').textContent = `${loc.district || loc.city || ''} · ${locText}`;
    }

    let contactHtml = '';
    if (con.whatsapp) {
        contactHtml += `<div class="contact-card"><h3>${t('contact_whatsapp_title')}</h3><p>${t('contact_whatsapp_desc')}</p><a href="${escapeHtml(waLink)}" target="_blank" rel="noopener" class="btn btn-gold">${t('contact_whatsapp_btn')}</a></div>`;
    }
    if (con.email) {
        contactHtml += `<div class="contact-card"><h3>${t('contact_email_title')}</h3><p>${t('contact_email_desc')}</p><a href="mailto:${escapeHtml(con.email)}" class="btn btn-ghost contact-email-btn">${escapeHtml(con.email)}</a></div>`;
    }
    el('contact-grid').innerHTML = contactHtml;
    const contactSection = document.querySelector('.contact');
    if (contactSection) contactSection.style.display = contactHtml ? '' : 'none';

    el('foot-description').textContent = ft.description || '';
    el('foot-copyright').textContent = ft.copyright || '';
    el('foot-made-by').textContent = ft.made_by || '';

    let socialHtml = '';
    if (soc.instagram) socialHtml += `<a href="${escapeHtml(soc.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>`;
    if (soc.facebook) socialHtml += `<a href="${escapeHtml(soc.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>`;
    if (con.whatsapp) socialHtml += `<a href="${escapeHtml(waLink)}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONS.whatsapp}</a>`;
    if (soc.tiktok) socialHtml += `<a href="${escapeHtml(soc.tiktok)}" target="_blank" rel="noopener" aria-label="TikTok">${ICONS.tiktok}</a>`;
    el('social-row').innerHTML = socialHtml;

    el('wa-float').href = waLink;
    el('mobile-bar-link').href = waLink;
    el('mobile-bar-text').textContent = t('mobile_bar');

    applyTheme(currentTheme);

    el('nav-link-about').textContent = t('nav_about');
    el('nav-link-amenities').textContent = t('nav_amenities');
    el('nav-link-gallery').textContent = t('nav_gallery');
    el('nav-link-pricing').textContent = t('nav_pricing');
    el('nav-link-faq').textContent = t('nav_faq');
    el('nav-link-location').textContent = t('nav_location');

    el('amenities-eyebrow').textContent = t('amenities_eyebrow');
    el('amenities-title').textContent = t('amenities_title');
    el('gallery-eyebrow').textContent = t('gallery_eyebrow');
    el('faq-eyebrow').textContent = t('faq_eyebrow');
    el('faq-title').textContent = t('faq_title');

    el('lang-toggle').textContent = t('lang_btn');

    const footerNav = el('foot-cols');
    if (footerNav) {
        const h4 = footerNav.querySelector('h4');
        if (h4) h4.textContent = t('foot_nav');
        const links = footerNav.querySelectorAll('a');
        if (links[0]) links[0].textContent = t('nav_about');
        if (links[1]) links[1].textContent = t('nav_amenities');
        if (links[2]) links[2].textContent = t('nav_gallery');
        if (links[3]) links[3].textContent = t('nav_pricing');
        if (links[4]) links[4].textContent = t('nav_location');
    }

    initInteractions();

    const splash = document.getElementById('splash');
    if (splash) {
        splash.classList.add('hide');
        setTimeout(() => splash.remove(), 500);
    }
}

function initInteractions() {
    const header = document.getElementById('header');
    if (window._onScroll) window.removeEventListener('scroll', window._onScroll);
    window._onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 40);
        const bar = document.getElementById('scroll-progress');
        if (bar) {
            const total = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.width = total > 0 ? `${(window.scrollY / total) * 100}%` : '0%';
        }
    };
    window.addEventListener('scroll', window._onScroll);

    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');
    const navBackdrop = document.getElementById('nav-backdrop');
    const navClose = document.getElementById('nav-close');

    const setNav = (open) => {
        navLinks.classList.toggle('open', open);
        document.body.classList.toggle('nav-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        if (navBackdrop) navBackdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
    };

    if (window._onBurgerClick) burger.removeEventListener('click', window._onBurgerClick);
    window._onBurgerClick = () => setNav(!navLinks.classList.contains('open'));
    burger.addEventListener('click', window._onBurgerClick);
    burger.setAttribute('aria-expanded', navLinks.classList.contains('open') ? 'true' : 'false');

    if (navClose) {
        if (window._onNavCloseClick) navClose.removeEventListener('click', window._onNavCloseClick);
        window._onNavCloseClick = () => setNav(false);
        navClose.addEventListener('click', window._onNavCloseClick);
    }

    if (navBackdrop) {
        if (window._onNavBackdropClick) navBackdrop.removeEventListener('click', window._onNavBackdropClick);
        window._onNavBackdropClick = () => setNav(false);
        navBackdrop.addEventListener('click', window._onNavBackdropClick);
    }

    navLinks.querySelectorAll('a').forEach(a => {
        if (a._navCloseHandler) a.removeEventListener('click', a._navCloseHandler);
        a._navCloseHandler = () => setNav(false);
        a.addEventListener('click', a._navCloseHandler);
    });

    if (window._onNavKeydown) document.removeEventListener('keydown', window._onNavKeydown);
    window._onNavKeydown = (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) setNav(false);
    };
    document.addEventListener('keydown', window._onNavKeydown);

    if (window._onNavResize) window.removeEventListener('resize', window._onNavResize);
    window._onNavResize = () => {
        if (window.innerWidth > 720) setNav(false);
        document.querySelectorAll('.faq-item.open .faq-a').forEach(a => {
            a.style.maxHeight = a.scrollHeight + 'px';
        });
    };
    window.addEventListener('resize', window._onNavResize);

    document.querySelectorAll('.faq-item').forEach(item => {
        const q = item.querySelector('.faq-q');
        const a = item.querySelector('.faq-a');
        if (item._faqHandler) q.removeEventListener('click', item._faqHandler);
        item._faqHandler = () => {
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item.open').forEach(o => {
                o.classList.remove('open');
                o.querySelector('.faq-a').style.maxHeight = null;
            });
            if (!isOpen) {
                item.classList.add('open');
                a.style.maxHeight = a.scrollHeight + 'px';
            }
        };
        q.addEventListener('click', item._faqHandler);
    });

    if (window._revealObserver) window._revealObserver.disconnect();
    window._revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => window._revealObserver.observe(el));
}

document.addEventListener('DOMContentLoaded', async () => {
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('lang-toggle').addEventListener('click', toggleLang);

    el('lb-close').addEventListener('click', closeLightbox);
    el('lb-prev').addEventListener('click', prevSlide);
    el('lb-next').addEventListener('click', nextSlide);
    el('lightbox').addEventListener('click', (e) => {
        if (e.target === el('lightbox')) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (!el('lightbox').classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    let touchStartX = 0;
    el('lightbox').addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; });
    el('lightbox').addEventListener('touchend', (e) => {
        const delta = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(delta) > 50) { delta > 0 ? prevSlide() : nextSlide(); }
    });

    const config = await loadConfig();
    if (config) {
        savedConfig = config;
        render(config);
    }
});