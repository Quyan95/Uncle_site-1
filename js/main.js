document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger-btn');
    const menu = document.querySelector('.modal');
    const lightbox = document.getElementById('lightbox');
    const serviceCards = document.querySelectorAll('.services__items[data-modal]');
    const serviceModals = document.querySelectorAll('.service-modal');

    const isOverlayOpen = (overlay) => overlay?.classList.contains('show');
    const syncScrollLock = () => {
        const open = isOverlayOpen(menu) || isOverlayOpen(lightbox) ||
            Array.from(serviceModals).some(isOverlayOpen);
        document.body.style.overflow = open ? 'hidden' : '';
    };

    const closeOverlay = (overlay) => {
        if (!overlay) return;
        overlay.classList.remove('show');
        overlay.setAttribute('aria-hidden', 'true');
        const video = overlay.querySelector('video');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
        syncScrollLock();
    };

    const openOverlay = (overlay) => {
        if (!overlay) return;
        overlay.classList.add('show');
        overlay.setAttribute('aria-hidden', 'false');
        syncScrollLock();
    };

    if (burger && menu) {
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-controls', 'mobile-menu');
        menu.id = menu.id || 'mobile-menu';
        menu.setAttribute('aria-hidden', 'true');
        burger.addEventListener('click', () => {
            const opening = !isOverlayOpen(menu);
            if (opening) openOverlay(menu);
            else closeOverlay(menu);
            burger.setAttribute('aria-expanded', String(opening));
        });
        menu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                closeOverlay(menu);
                burger.setAttribute('aria-expanded', 'false');
            });
        });
        document.addEventListener('click', (event) => {
            if (isOverlayOpen(menu) && !menu.contains(event.target) && !burger.contains(event.target)) {
                closeOverlay(menu);
                burger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    if (lightbox) {
        const image = lightbox.querySelector('.lightbox__img');
        const closeButton = lightbox.querySelector('.lightbox__close');
        lightbox.setAttribute('aria-hidden', 'true');
        document.querySelectorAll('.lightbox-img').forEach((thumbnail) => {
            thumbnail.addEventListener('click', () => {
                if (!image) return;
                image.src = thumbnail.currentSrc || thumbnail.src;
                image.alt = thumbnail.alt;
                openOverlay(lightbox);
                closeButton?.focus();
            });
        });
        closeButton?.addEventListener('click', () => closeOverlay(lightbox));
        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) closeOverlay(lightbox);
        });
    }

    serviceModals.forEach((modal) => {
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-hidden', 'true');
        modal.querySelector('.service-modal__close')?.addEventListener('click', () => closeOverlay(modal));
        modal.addEventListener('click', (event) => {
            if (event.target === modal) closeOverlay(modal);
        });
    });

    const openService = (card) => {
        const target = document.getElementById(card.dataset.modal);
        if (target) openOverlay(target);
    };

    serviceCards.forEach((card) => {
        card.addEventListener('click', () => openService(card));
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openService(card);
            }
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        closeOverlay(menu);
        closeOverlay(lightbox);
        serviceModals.forEach(closeOverlay);
        burger?.setAttribute('aria-expanded', 'false');
    });
});
