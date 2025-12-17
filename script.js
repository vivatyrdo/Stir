document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('marqueeTrack');
    
    if (track) {
        const content = track.innerHTML;
        track.innerHTML = content + content + content + content;

        const items = track.children;
        
        let totalWidth = 0;
        if (items.length > 0) {
            const itemStyle = window.getComputedStyle(items[0]);
            const itemWidth = items[0].offsetWidth;
            const itemGap = parseFloat(itemStyle.marginRight) || 20; 
            
            totalWidth = (itemWidth + itemGap) * (items.length / 4);
        }

        const styleSheet = document.createElement("style");
        styleSheet.innerText = `
            @keyframes scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(-${totalWidth}px); }
            }
        `;
        document.head.appendChild(styleSheet);
        
        track.style.animation = `scroll 40s linear infinite`;
    }

    const slides = document.querySelectorAll('.slide');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    let currentIndex = 0;

    function updateSlider() {
        slides.forEach((slide, index) => {
            slide.className = 'slide';
            
            const total = slides.length;
            const active = currentIndex;
            const prev = (currentIndex - 1 + total) % total;
            const next = (currentIndex + 1) % total;

            if (index === active) {
                slide.classList.add('active');
            } else if (index === prev) {
                slide.classList.add('prev');
            } else if (index === next) {
                slide.classList.add('next');
            }
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider();
    }

    if (slides.length > 0) {
        btnNext.addEventListener('click', nextSlide);
        btnPrev.addEventListener('click', prevSlide);
        updateSlider();
    }

    const codeGrid = document.getElementById('codeGrid');
    if (codeGrid) {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        const density = 3000; 
        
        let charsArray = [];
        for (let i = 0; i < density; i++) {
            charsArray.push(characters.charAt(Math.floor(Math.random() * characters.length)));
        }
        
        codeGrid.innerText = charsArray.join('');

        setInterval(() => {
            const changesCount = 30; 
            for (let i = 0; i < changesCount; i++) {
                const randomIndex = Math.floor(Math.random() * charsArray.length);
                const randomChar = characters.charAt(Math.floor(Math.random() * characters.length));
                charsArray[randomIndex] = randomChar;
            }
            codeGrid.innerText = charsArray.join('');
        }, 100); 
    }

    const csTrack = document.getElementById('csTrack');
    const csNext = document.getElementById('csNext');
    const csPrev = document.getElementById('csPrev');
    const csSlides = document.querySelectorAll('.cs-slide');
    
    if (csTrack && csSlides.length > 0) {
        let csIndex = 0;
        
        function updateCsSlider() {
            const slideWidth = csSlides[0].offsetWidth;
            
            csTrack.style.transform = `translateX(-${csIndex * slideWidth}px)`;
            
            csSlides.forEach((slide, idx) => {
                if (idx === csIndex) {
                    slide.classList.add('active');
                } else {
                    slide.classList.remove('active');
                }
            });
        }

        csNext.addEventListener('click', () => {
            if (csIndex < csSlides.length - 1) {
                csIndex++;
                updateCsSlider();
            } else {
                csIndex = 0;
                updateCsSlider();
            }
        });

        csPrev.addEventListener('click', () => {
            if (csIndex > 0) {
                csIndex--;
                updateCsSlider();
            }
        });

        updateCsSlider();
        
        window.addEventListener('resize', updateCsSlider);
    }
});