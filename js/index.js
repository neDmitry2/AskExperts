    (function () {
            const header = document.querySelector('.header');
            const toggle = document.querySelector('.header__toggle');
            const nav = document.querySelector('.header__nav');

            if (!header || !toggle || !nav) {
                console.warn('Burger menu elements not found');
                return;
            }

            toggle.addEventListener('click', () => {
                const isOpen = header.classList.toggle('header--open');
                toggle.setAttribute('aria-expanded', String(isOpen));
            });

            document.addEventListener('click', (e) => {
                if (!header.classList.contains('header--open')) return;
                
                const isClickInsideHeader = header.contains(e.target);

                if (!isClickInsideHeader) {
                    header.classList.remove('header--open');
                    toggle.setAttribute('aria-expanded', 'false');
                }
            });

            const mq = window.matchMedia('(min-width: 768px)');
            mq.addEventListener('change', (e) => {
                if (e.matches) {
                    header.classList.remove('header--open');
                    toggle.setAttribute('aria-expanded', 'false');
                }
            });
        })();
        
    let currentIndex = 0;
    const slider = document.querySelector('.services-slider-container .slider');
    const items = document.querySelectorAll('.services-slider-container .service-card');
    const totalItems = items.length;

    function getVisibleItemsCount() {
        if (window.innerWidth <= 768) return 2;
        return 3;
    }

    function getShiftAmount() {
        if (items.length === 0) return 0;

        const firstItem = items[0];
        const sliderStyle = window.getComputedStyle(slider);
        const gap = parseFloat(sliderStyle.gap) || 0;

        // Ширина карточки + отступ
        return firstItem.offsetWidth + gap;
    }

    function updateSlider() {
        const shift = getShiftAmount();
        slider.style.transform = `translateX(-${currentIndex * shift}px)`;
    }

    function nextSlide() {
        const visibleItems = getVisibleItemsCount();
        const maxIndex = totalItems - visibleItems;
        currentIndex++;
        if (currentIndex > maxIndex) {
            currentIndex = 0;
        }
        updateSlider();
    }

    function prevSlide() {
        const visibleItems = getVisibleItemsCount();
        const maxIndex = totalItems - visibleItems;

        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = maxIndex;
        }
        updateSlider();
    }

    window.addEventListener('resize', () => {
        currentIndex = 0;
        updateSlider();
    });