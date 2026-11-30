(function() {
    'use strict';

    var config = null;
    var currentLang = 'es';
    var galleryIndex = 0;

    var I18N = {
        es: {
            nav: { about: 'El Lodge', services: 'Servicios', gallery: 'Galería', location: 'Ubicación', book: 'Reservar' },
            hero: { cta: 'Reservar Ahora', more: 'Conocer Más' },
            about: { eyebrow: 'Sobre nosotros' },
            services: { title: 'Servicios & Amenities', subtitle: 'Todo lo que necesitás para una estadía perfecta' },
            gallery: { title: 'Galería', subtitle: 'Conocé nuestros espacios' },
            location: { title: 'Nuestra Ubicación', contact: 'Contacto', address: 'Dirección', phone: 'Teléfono', email: 'Email', social: 'Redes Sociales' },
            cta: { heading: '¿Listo para tu aventura?', subtitle: 'Reservá ahora y viví una experiencia inolvidable', btn: 'Ver disponibilidad' },
            footer: { nav: 'Navegación', contact: 'Contacto', rights: 'Todos los derechos reservados.' },
            whatsapp: 'Hola! Quiero consultar disponibilidad'
        },
        en: {
            nav: { about: 'The Lodge', services: 'Services', gallery: 'Gallery', location: 'Location', book: 'Book Now' },
            hero: { cta: 'Book Now', more: 'Learn More' },
            about: { eyebrow: 'About us' },
            services: { title: 'Services & Amenities', subtitle: 'Everything you need for a perfect stay' },
            gallery: { title: 'Gallery', subtitle: 'Discover our spaces' },
            location: { title: 'Our Location', contact: 'Contact', address: 'Address', phone: 'Phone', email: 'Email', social: 'Social Media' },
            cta: { heading: 'Ready for your adventure?', subtitle: 'Book now and experience something unforgettable', btn: 'Check availability' },
            footer: { nav: 'Navigation', contact: 'Contact', rights: 'All rights reserved.' },
            whatsapp: 'Hi! I\'d like to check availability'
        }
    };

    function t(key) {
        var keys = key.split('.');
        var val = I18N[currentLang];
        for (var i = 0; i < keys.length; i++) {
            if (val && val[keys[i]] !== undefined) val = val[keys[i]];
            else return key;
        }
        return val;
    }

    async function loadConfig() {
        if (window.__CONFIG) return window.__CONFIG;
        try {
            var resp = await fetch('config.json');
            if (!resp.ok) throw new Error('not found');
            return await resp.json();
        } catch (e) {
            document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:Poppins,sans-serif;text-align:center;padding:40px;"><div><h1 style="font-family:Montserrat,sans-serif;margin-bottom:16px;">Error: config no encontrado</h1><p style="color:#666;">Asegurate de que config-data.js o config.json estén en la misma carpeta que index.html.</p></div></div>';
            return null;
        }
    }

    function setText(id, text) {
        var el = document.getElementById(id);
        if (el && text !== undefined && text !== null) el.textContent = text;
    }

    function setAttr(id, attr, val) {
        var el = document.getElementById(id);
        if (el && val) el.setAttribute(attr, val);
    }

    function render(c) {
        if (!c) return;
        config = c;
        var b = c.business || {};
        var h = c.hero || {};
        var loc = c.location || {};
        var con = c.contact || {};
        var soc = c.social || {};
        var ab = c.about || {};
        var g = c.gallery || {};
        var ft = c.footer || {};
        var am = c.amenities || [];

        var siteName = b.name || '';
        var siteUrl = window.location.origin + '/';

        document.title = siteName;
        setAttr('meta-title', 'content', siteName);
        setText('meta-title', siteName);
        setAttr('meta-description', 'content', (b.description || '').substring(0, 160));
        setAttr('og-title', 'content', siteName);
        setAttr('og-description', 'content', (b.description || '').substring(0, 160));
        setAttr('og-url', 'content', siteUrl);
        setAttr('twitter-title', 'content', siteName);
        setAttr('twitter-description', 'content', (b.description || '').substring(0, 160));

        var heroTitle = h.title_em ? ((h.title_line1 || '') + ' ' + h.title_em + ' ' + (h.title_line2 || '')).trim() : (h.title_line1 || siteName);
        setText('hero-title', heroTitle);
        setText('hero-subtitle', h.subtitle || b.tagline || '');
        setText('hero-cta-text', t('hero.cta'));
        setText('hero-cta-secondary-text', t('hero.more'));

        var logoUrl = c.logo || 'logo.jpg';
        setAttr('nav-logo', 'src', logoUrl);
        setAttr('nav-logo', 'alt', siteName);
        setAttr('footer-logo', 'src', logoUrl);
        setAttr('footer-logo', 'alt', siteName);

        var faviconLink = document.querySelector('link[rel="icon"]');
        if (faviconLink) faviconLink.href = logoUrl;

        if (h.poster) {
            var heroStyle = document.createElement('style');
            heroStyle.textContent = '.hero::before { background: linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.5)), url("' + h.poster + '") !important; background-size: cover !important; background-position: center !important; }';
            document.head.appendChild(heroStyle);
        }

        var heroSection = document.getElementById('hero');
        if (heroSection && h.video) {
            var existingVideo = heroSection.querySelector('video');
            if (!existingVideo) {
                var vid = document.createElement('video');
                vid.muted = true;
                vid.loop = true;
                vid.autoplay = true;
                vid.playsInline = true;
                vid.src = h.video;
                if (h.poster) vid.poster = h.poster;
                vid.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;z-index:-1;';
                heroSection.prepend(vid);
                var vidStyle = document.createElement('style');
                vidStyle.textContent = '.hero::before { display: none !important; }';
                document.head.appendChild(vidStyle);
            }
        }

        if (soc.instagram) {
            setAttr('nav-instagram', 'href', soc.instagram);
        }

        var phoneDigits = (con.whatsapp || '').replace(/\D/g, '');
        var waUrl = phoneDigits ? 'https://wa.me/' + phoneDigits + '?text=' + encodeURIComponent(t('whatsapp')) : '#';
        setAttr('whatsapp-float', 'href', waUrl);
        if (!phoneDigits) {
            var wf = document.getElementById('whatsapp-float');
            if (wf) wf.style.display = 'none';
        }

        if (con.email) {
            setAttr('hero-cta-primary', 'href', 'mailto:' + con.email);
        }

        setText('about-title', ab.title || 'Bienvenidos a ' + siteName);
        setText('about-subtitle', ab.description || b.description || '');
        setText('about-heading-1', ab.title || 'Sobre nosotros');
        setText('about-paragraph-1', (ab.paragraphs && ab.paragraphs[0]) || b.description || '');
        setText('about-heading-2', 'Atención Personalizada');
        setText('about-paragraph-2', (ab.paragraphs && ab.paragraphs[1]) || 'Te ayudamos a planificar tu estadía.');
        setText('about-heading-3', 'Ambiente Hogareño');
        setText('about-paragraph-3', (ab.paragraphs && ab.paragraphs[2]) || 'Espacios cálidos y acogedores.');

        var photo1 = (ab.photos && ab.photos[0]) || { src: 'fotos/foto-01.jpg', alt: siteName };
        var photo2 = (ab.photos && ab.photos[1]) || photo1;
        var photo3 = (ab.photos && ab.photos[2]) || photo1;

        setAttr('about-photo-1', 'src', photo1.src);
        setAttr('about-photo-1', 'alt', photo1.alt || '');
        setAttr('about-photo-2', 'src', photo2.src);
        setAttr('about-photo-2', 'alt', photo2.alt || '');
        setAttr('about-photo-3', 'src', photo3.src);
        setAttr('about-photo-3', 'alt', photo3.alt || '');

        setText('services-title', t('services.title'));
        setText('services-subtitle', t('services.subtitle'));

        var servicesGrid = document.getElementById('services-grid');
        if (servicesGrid && am.length > 0) {
            var ICONS = {
                wifi: 'fa-wifi', kitchen: 'fa-utensils', pool: 'fa-swimming-pool', parking: 'fa-parking',
                tv: 'fa-tv', grill: 'fa-fire', breakfast: 'fa-coffee', ac: 'fa-snowflake',
                laundry: 'fa-tshirt', luggage: 'fa-suitcase', tour: 'fa-hiking', transfer: 'fa-shuttle-van',
                bar: 'fa-cocktail', garden: 'fa-leaf', heating: 'fa-fire', lockers: 'fa-lock',
                desk: 'fa-laptop', plugs: 'fa-plug', microwave: 'fa-microwave', fridge: 'fa-snowflake',
                common: 'fa-couch', bicycle: 'fa-bicycle', coffee: 'fa-mug-hot', reception: 'fa-bell-concierge',
                bed: 'fa-bed', sun: 'fa-sun', pin: 'fa-map-marker-alt', air: 'fa-wind'
            };
            servicesGrid.innerHTML = am.map(function(a) {
                return '<div class="service-item"><i class="fas ' + (ICONS[a.icon] || 'fa-check') + '"></i><h4>' + (a.title || '') + '</h4><p>' + (a.description || '') + '</p></div>';
            }).join('');
        }

        setText('gallery-title', t('gallery.title'));
        setText('gallery-subtitle', t('gallery.subtitle'));
        renderGallery(g.images || []);

        setText('location-title', t('location.title'));
        setText('location-subtitle', loc.description || ('En el corazón de ' + (loc.city || '')));
        setText('location-label-contact', t('location.contact'));
        setText('location-label-address', t('location.address'));
        setText('location-label-phone', t('location.phone'));
        setText('location-label-email', t('location.email'));
        setText('location-label-social', t('location.social'));
        setText('location-address', loc.address || '');
        setText('location-phone', con.phone || con.whatsapp || '');
        setText('location-email', con.email || '');

        var mapEl = document.getElementById('location-map');
        if (mapEl && loc.map_embed) {
            mapEl.innerHTML = '<iframe src="' + loc.map_embed + '" width="100%" height="100%" style="border:0; border-radius: 20px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa de ubicación"></iframe>';
        } else if (mapEl && loc.map_query) {
            var q = encodeURIComponent(loc.map_query);
            mapEl.innerHTML = '<iframe src="https://maps.google.com/maps?q=' + q + '&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" style="border:0; border-radius: 20px;" allowfullscreen="" loading="lazy" title="Mapa de ubicación"></iframe>';
        }

        var socialHtml = [];
        if (soc.instagram) socialHtml.push('<a href="' + soc.instagram + '" target="_blank" rel="noopener noreferrer"><i class="fab fa-instagram"></i> Instagram</a>');
        if (soc.facebook) socialHtml.push('<a href="' + soc.facebook + '" target="_blank" rel="noopener noreferrer"><i class="fab fa-facebook"></i> Facebook</a>');
        if (soc.tiktok) socialHtml.push('<a href="' + soc.tiktok + '" target="_blank" rel="noopener noreferrer"><i class="fab fa-tiktok"></i> TikTok</a>');
        setHTML('social-links', socialHtml.join(''));
        setHTML('footer-social', socialHtml.join(''));

        setText('cta-heading', t('cta.heading'));
        setText('cta-subtitle', t('cta.subtitle'));
        setText('cta-btn-text', t('cta.btn'));
        if (phoneDigits) {
            setAttr('cta-btn', 'href', waUrl);
        } else if (con.email) {
            setAttr('cta-btn', 'href', 'mailto:' + con.email);
        }

        setText('nav-link-about', t('nav.about'));
        setText('nav-link-services', t('nav.services'));
        setText('nav-link-gallery', t('nav.gallery'));
        setText('nav-link-location', t('nav.location'));
        setText('mob-link-about', t('nav.about'));
        setText('mob-link-services', t('nav.services'));
        setText('mob-link-gallery', t('nav.gallery'));
        setText('mob-link-location', t('nav.location'));
        setText('footer-nav-title', t('footer.nav'));
        setText('footer-contact-title', t('footer.contact'));
        setText('footer-link-about', t('nav.about'));
        setText('footer-link-services', t('nav.services'));
        setText('footer-link-gallery', t('nav.gallery'));
        setText('footer-link-location', t('nav.location'));
        setText('footer-description', ft.description || b.description || '');
        setText('footer-brand-name', siteName);
        setText('footer-rights', t('footer.rights'));
        setText('currentYear', new Date().getFullYear().toString());

        var footerContact = document.getElementById('footer-contact');
        if (footerContact) {
            var fc = [];
            var phoneRaw = con.phone || con.whatsapp || '';
            var phoneClean = phoneRaw.replace(/\D/g, '');
            if (phoneClean) fc.push('<li><a href="tel:' + phoneClean + '"><i class="fas fa-phone"></i> ' + phoneRaw + '</a></li>');
            if (con.email) fc.push('<li><a href="mailto:' + con.email + '"><i class="fas fa-envelope"></i> ' + con.email + '</a></li>');
            if (loc.city) fc.push('<li><a href="#location"><i class="fas fa-map-marker-alt"></i> ' + loc.city + '</a></li>');
            footerContact.innerHTML = fc.join('');
        }

        if (c.schema_ld) {
            var schemaStr = JSON.stringify(c.schema_ld).replace(/<\/script/g, '<\\/script');
            var schemaEl = document.getElementById('schema-json');
            if (schemaEl) schemaEl.textContent = schemaStr;
        }

        initInteractions();
    }

    function setHTML(id, html) {
        var el = document.getElementById(id);
        if (el && html !== undefined && html !== null) el.innerHTML = html;
    }

    function renderGallery(images) {
        var slidesEl = document.getElementById('gallery-slides');
        var dotsEl = document.getElementById('gallery-dots');
        var thumbsEl = document.getElementById('gallery-thumbs');
        if (!slidesEl || images.length === 0) return;

        slidesEl.innerHTML = images.map(function(img, i) {
            return '<div class="carousel-slide' + (i === 0 ? ' active' : '') + '"><img src="' + img.src + '" alt="' + (img.alt || '') + '"></div>';
        }).join('');

        dotsEl.innerHTML = images.map(function(_, i) {
            return '<button class="carousel-dot' + (i === 0 ? ' active' : '') + '" data-slide="' + i + '" aria-label="Ir a imagen ' + (i + 1) + '"></button>';
        }).join('');

        thumbsEl.innerHTML = images.map(function(img, i) {
            return '<div class="carousel-thumb' + (i === 0 ? ' active' : '') + '" data-slide="' + i + '"><img loading="lazy" src="' + img.src + '" alt="' + (img.alt || '') + '"></div>';
        }).join('');

        var counter = document.getElementById('gallery-counter');
        if (counter) counter.textContent = '1 / ' + images.length;

        galleryIndex = 0;
        setupCarousel('gallery', images.length);
    }

    function setupCarousel(prefix, total) {
        var prevBtn = document.getElementById(prefix + '-prev');
        var nextBtn = document.getElementById(prefix + '-next');
        var slides = document.querySelectorAll('#' + prefix + '-carousel .carousel-slide');
        var dots = document.querySelectorAll('#' + prefix + '-dots .carousel-dot');
        var thumbs = document.querySelectorAll('#' + prefix + '-thumbs .carousel-thumb');
        var counter = document.getElementById(prefix + '-counter');

        function goTo(idx) {
            if (idx < 0) idx = total - 1;
            if (idx >= total) idx = 0;
            galleryIndex = idx;
            slides.forEach(function(s, i) { s.classList.toggle('active', i === idx); });
            dots.forEach(function(d, i) { d.classList.toggle('active', i === idx); });
            thumbs.forEach(function(th, i) { th.classList.toggle('active', i === idx); });
            if (counter) counter.textContent = (idx + 1) + ' / ' + total;
        }

        if (prevBtn) prevBtn.addEventListener('click', function() { goTo(galleryIndex - 1); });
        if (nextBtn) nextBtn.addEventListener('click', function() { goTo(galleryIndex + 1); });
        dots.forEach(function(d) { d.addEventListener('click', function() { goTo(parseInt(d.dataset.slide)); }); });
        thumbs.forEach(function(th) { th.addEventListener('click', function() { goTo(parseInt(th.dataset.slide)); }); });
    }

    function initTheme() {
        var saved = localStorage.getItem('theme');
        if (saved === 'dark' || saved === 'light') {
            document.documentElement.classList.toggle('dark', saved === 'dark');
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.classList.add('dark');
        }
        updateThemeIcon();
    }

    function updateThemeIcon() {
        var btn = document.getElementById('theme-toggle');
        if (!btn) return;
        var icon = btn.querySelector('i');
        if (!icon) return;
        if (document.documentElement.classList.contains('dark')) {
            icon.className = 'fas fa-sun';
            btn.setAttribute('aria-label', 'Switch to light mode');
        } else {
            icon.className = 'fas fa-moon';
            btn.setAttribute('aria-label', 'Switch to dark mode');
        }
    }

    function toggleTheme() {
        document.documentElement.classList.toggle('dark');
        var isDark = document.documentElement.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcon();
    }

    function initInteractions() {
        var overlay = document.querySelector('.mobile-menu-overlay');
        var mobileMenu = document.querySelector('.mobile-menu');
        var menuToggle = document.querySelector('.menu-toggle');
        var menuClose = document.querySelector('.mobile-menu-close');

        function closeMenu() {
            if (overlay) overlay.classList.remove('active');
            if (mobileMenu) mobileMenu.classList.remove('active');
            if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        }

        if (menuToggle) {
            menuToggle.addEventListener('click', function() {
                overlay && overlay.classList.add('active');
                mobileMenu && mobileMenu.classList.add('active');
                menuToggle.setAttribute('aria-expanded', 'true');
            });
        }
        if (menuClose) menuClose.addEventListener('click', closeMenu);
        if (overlay) overlay.addEventListener('click', closeMenu);

        if (mobileMenu) {
            mobileMenu.querySelectorAll('a').forEach(function(a) { a.addEventListener('click', closeMenu); });
        }

        window.removeEventListener('scroll', onScroll);
        window.addEventListener('scroll', onScroll);
        onScroll();

        document.querySelectorAll('.lang-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                currentLang = btn.dataset.lang;
                document.querySelectorAll('.lang-btn').forEach(function(b) { b.classList.toggle('active', b === btn); });
                if (config) render(config);
            });
        });

        var themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.removeEventListener('click', toggleTheme);
            themeBtn.addEventListener('click', toggleTheme);
        }
    }

    function onScroll() {
        var header = document.getElementById('site-header');
        if (header) header.classList.toggle('scrolled', window.scrollY > 50);
    }

    initTheme();
    loadConfig().then(function(c) { if (c) render(c); });
})();
