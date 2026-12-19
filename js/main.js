document.addEventListener('DOMContentLoaded', () => {
    // ===== Burger menu ===== (оставляем как было)
    const burger = document.querySelector('.burger-btn');
    const modal = document.querySelector('.modal');

    if (burger && modal) {
        burger.addEventListener('click', (e) => {
            e.stopPropagation();
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });

        document.addEventListener('click', (e) => {
            if (
                modal.classList.contains('show') &&
                !burger.contains(e.target) &&
                !modal.contains(e.target)
            ) {
                modal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    }

    // ===== Lightbox ===== (оставляем как было)
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox.querySelector('.lightbox__img');
    const lightboxClose = lightbox.querySelector('.lightbox__close');
    const galleryImages = document.querySelectorAll('.lightbox-img');

    galleryImages.forEach((img) => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    function closeLightbox() {
        lightbox.classList.remove('show');
        document.body.style.overflow = '';
    }

    // ===== НОВОЕ: Модальные окна услуг =====
const serviceCards = document.querySelectorAll('.services__items[data-modal]');
const serviceModals = document.querySelectorAll('.service-modal');

// Функция остановки видео внутри модалки
function stopVideo(modal) {
    const video = modal.querySelector('video');
    if (video) {
        video.pause();
        video.currentTime = 0;
    }
}

// Открытие модального окна
serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        const modalId = card.getAttribute('data-modal');
        const targetModal = document.getElementById(modalId);

        if (targetModal) {
            targetModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Закрытие модальных окон
serviceModals.forEach(modal => {
    const closeBtn = modal.querySelector('.service-modal__close');

    const closeModal = () => {
        modal.classList.remove('show');
        document.body.style.overflow = '';
        stopVideo(modal);
    };

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});

// Закрытие по клавише Escape для всех модальных окон
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        serviceModals.forEach(modal => {
            if (modal.classList.contains('show')) {
                modal.classList.remove('show');
                document.body.style.overflow = '';
                stopVideo(modal);
            }
        });
    }
});});