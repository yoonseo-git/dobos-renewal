// 타이핑 효과
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Hero 타이틀 타이핑 효과
window.addEventListener('load', () => {
    const titleLines = document.querySelectorAll('.title-line');
    const subtitle = document.querySelector('.hero-subtitle');
    const description = document.querySelector('.hero-description');
    const buttons = document.querySelector('.hero-buttons');

    // 처음엔 숨기기
    if (subtitle) subtitle.style.opacity = '0';
    if (description) description.style.opacity = '0';
    if (buttons) buttons.style.opacity = '0';

    // 첫 번째 줄: TRUSTED
    if (titleLines[0]) {
        typeWriter(titleLines[0], 'TRUSTED', 80);
    }

    // 두 번째 줄: COMPANY (1초 후)
    setTimeout(() => {
        if (titleLines[1]) {
            typeWriter(titleLines[1], 'COMPANY', 80);
        }
    }, 800);

    // GLOBAL LEADER (2초 후)
    setTimeout(() => {
        if (subtitle) {
            subtitle.style.transition = 'opacity 1s';
            subtitle.style.opacity = '1';
        }
    }, 1800);

    // 설명 텍스트 (2.5초 후)
    setTimeout(() => {
        if (description) {
            description.style.transition = 'opacity 1s';
            description.style.opacity = '1';
        }
    }, 2300);

    // 버튼들 (3초 후)
    setTimeout(() => {
        if (buttons) {
            buttons.style.transition = 'opacity 1s';
            buttons.style.opacity = '1';
        }
    }, 2800);
});

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 스크롤 시 네비게이션 그림자 추가
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// 숫자 카운팅 애니메이션
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const isPercent = element.textContent.includes('%');
    const isPlus = element.textContent.includes('+');
    const isSlash = element.textContent.includes('/');

    if (isSlash) return; // 24/7 같은 건 애니메이션 안 함

    const targetNumber = parseInt(target);
    const increment = targetNumber / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= targetNumber) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            if (isPercent) {
                element.textContent = Math.floor(start) + '%';
            } else if (isPlus) {
                element.textContent = Math.floor(start) + '+';
            } else {
                element.textContent = Math.floor(start);
            }
        }
    }, 16);
};

// Stats 섹션이 화면에 보이면 카운팅 시작
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const originalText = stat.textContent;
                animateCounter(stat, originalText);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// 카드 페이드인 애니메이션
const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 150);  // 딜레이도 더 길게
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.about-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(120px)';  // 30px → 80px (훨씬 아래에서 시작)
    card.style.transition = 'all 0.8s ease';    // 0.6s → 0.8s (더 느리게)
    fadeInObserver.observe(card);
});

// Top 버튼 표시/숨김
const topButton = document.getElementById('topButton');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        topButton.classList.add('show');
    } else {
        topButton.classList.remove('show');
    }
});

// Top 버튼 클릭 이벤트
if (topButton) {
    topButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


console.log('Dobos Renewal - JavaScript Loaded!');