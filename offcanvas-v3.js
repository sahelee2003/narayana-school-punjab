(function () {
    const toggleBtn = document.getElementById('mobile-offcanvas-toggle');
    const closeBtn = document.getElementById('mobile-offcanvas-close');
    const offcanvas = document.getElementById('mobile-offcanvas');
    const backdrop = document.getElementById('mobile-offcanvas-backdrop');
    const navLinks = document.querySelectorAll('.mobile-nav-link');
    const faqToggles = document.querySelectorAll('#faqs .faq-toggle');
    let faqHighlightTimeout;

    function setFaqExpanded(toggle, expanded) {
        const content = toggle.nextElementSibling;
        const icon = toggle.querySelector('.faq-icon');
        const item = toggle.parentElement;
        toggle.setAttribute('aria-expanded', String(expanded));
        content.classList.toggle('hidden', !expanded);
        item.classList.toggle('is-open', expanded);
        if (icon) icon.classList.toggle('rotate-180', !expanded);
    }

    function openFaq(toggle, highlight) {
        faqToggles.forEach(function (faqToggle) {
            setFaqExpanded(faqToggle, faqToggle === toggle);
        });

        if (highlight) {
            window.clearTimeout(faqHighlightTimeout);
            faqToggles.forEach(function (faqToggle) {
                faqToggle.parentElement.classList.remove('is-targeted');
            });
            toggle.parentElement.classList.add('is-targeted');
            faqHighlightTimeout = window.setTimeout(function () {
                toggle.parentElement.classList.remove('is-targeted');
            }, 1400);
        }
    }

    faqToggles.forEach(function (toggle, index) {
        const content = toggle.nextElementSibling;
        const item = toggle.parentElement;
        const questionText = toggle.querySelector('span');
        const iconWrap = toggle.querySelector('.faq-icon').parentElement;
        const toggleId = 'faq-toggle-' + (index + 1);
        const contentId = 'faq-answer-' + (index + 1);
        const expanded = index === 0;

        item.classList.add('faq-item');
        if (questionText) questionText.classList.add('faq-question-text');
        if (iconWrap) iconWrap.classList.add('faq-icon-wrap');
        toggle.id = toggleId;
        toggle.setAttribute('aria-controls', contentId);
        content.id = contentId;
        content.setAttribute('role', 'region');
        content.setAttribute('aria-labelledby', toggleId);
        setFaqExpanded(toggle, expanded);
    });

    document.addEventListener('click', function (event) {
        const toggle = event.target instanceof Element
            ? event.target.closest('#faqs .faq-toggle')
            : null;
        if (!toggle) return;

        event.preventDefault();
        event.stopPropagation();

        const shouldExpand = toggle.getAttribute('aria-expanded') !== 'true';
        if (shouldExpand) {
            openFaq(toggle);
        } else {
            setFaqExpanded(toggle, false);
        }
    }, true);

    function openMobileOffcanvas() {
        if (!offcanvas || !backdrop) return;
        offcanvas.classList.remove('translate-x-full');
        offcanvas.classList.add('translate-x-0');
        backdrop.classList.remove('opacity-0', 'pointer-events-none');
        backdrop.classList.add('opacity-100');
        document.body.classList.add('overflow-hidden');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMobileOffcanvas() {
        if (!offcanvas || !backdrop) return;
        offcanvas.classList.remove('translate-x-0');
        offcanvas.classList.add('translate-x-full');
        backdrop.classList.remove('opacity-100');
        backdrop.classList.add('opacity-0', 'pointer-events-none');
        document.body.classList.remove('overflow-hidden');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }

    // Expose globally
    window.closeMobileOffcanvas = closeMobileOffcanvas;
    window.openMobileOffcanvas = openMobileOffcanvas;

    if (toggleBtn) toggleBtn.addEventListener('click', openMobileOffcanvas);
    if (closeBtn) closeBtn.addEventListener('click', closeMobileOffcanvas);
    if (backdrop) backdrop.addEventListener('click', closeMobileOffcanvas);

    // Close offcanvas when open-modal-btn inside drawer is clicked
    if (offcanvas) {
        const modalBtnsInDrawer = offcanvas.querySelectorAll('.open-modal-btn');
        modalBtnsInDrawer.forEach(function (btn) {
            btn.addEventListener('click', function () {
                closeMobileOffcanvas();
            });
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && offcanvas && !offcanvas.classList.contains('translate-x-full')) {
            closeMobileOffcanvas();
        }
    });

    // Handle smooth scroll for navigation links
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                let targetElement = document.getElementById(targetId);
                if (targetElement && targetElement.offsetParent === null) {
                    const allTargets = document.querySelectorAll('#' + targetId + ', [id^="' + targetId + '"]');
                    for (let i = 0; i < allTargets.length; i++) {
                        if (allTargets[i].offsetParent !== null) {
                            targetElement = allTargets[i];
                            break;
                        }
                    }
                }

                closeMobileOffcanvas();

                if (targetElement) {
                    if (targetElement.id && targetElement.id.startsWith('faq-question-')) {
                        const faqToggle = targetElement.querySelector('.faq-toggle');
                        if (faqToggle && Array.from(faqToggles).includes(faqToggle)) {
                            openFaq(faqToggle, true);
                        }
                    }

                    setTimeout(function () {
                        const nav = document.querySelector('nav');
                        const navHeight = nav ? nav.offsetHeight : 64;
                        const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                        const offsetPosition = Math.max(0, elementPosition - navHeight - 12);

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }, 180);
                }
            }
        });
    });
})();
