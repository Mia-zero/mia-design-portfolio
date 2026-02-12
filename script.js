// 初始化GSAP
if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// 自定义鼠标光标
const cursor = document.createElement('div');
cursor.classList.add('cursor');
document.body.appendChild(cursor);

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

function animateCursor() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    
    cursorX += dx * 0.1;
    cursorY += dy * 0.1;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(animateCursor);
}

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

animateCursor();

// 鼠标悬停效果
const links = document.querySelectorAll('a');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursor.style.background = '#CCFF00';
    });
    link.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = '#CCFF00';
    });
});

// 处理头像加载状态
function handleAvatarLoading() {
    const avatarImg = document.querySelector('.hero-avatar img');
    if (avatarImg) {
        avatarImg.classList.add('loading');
        avatarImg.onload = function() {
            avatarImg.classList.remove('loading');
        };
        // 如果图片加载失败，也移除loading状态
        avatarImg.onerror = function() {
            avatarImg.classList.remove('loading');
        };
    }
}

// 打开头像模态框
function openAvatarModal() {
    const modal = document.getElementById('avatarModal');
    if (modal) {
        modal.style.display = 'block';
        // 禁止背景滚动
        document.body.style.overflow = 'hidden';
        
        // 延迟2秒后跳转到关于我的页面
        setTimeout(() => {
            closeAvatarModal();
            window.location.href = 'about.html';
        }, 2000);
    }
}

// 关闭头像模态框
function closeAvatarModal() {
    const modal = document.getElementById('avatarModal');
    if (modal) {
        modal.style.display = 'none';
        // 恢复背景滚动
        document.body.style.overflow = 'auto';
    }
}

// 点击模态框外部关闭
window.onclick = function(event) {
    const modal = document.getElementById('avatarModal');
    if (event.target == modal) {
        closeAvatarModal();
    }
}

// 入场动画
function animateOnLoad() {
    // 处理头像加载状态
    handleAvatarLoading();
    
    if (typeof gsap !== 'undefined') {
        // Hero区域动画
        gsap.from('.hero-avatar', {
            opacity: 0,
            scale: 0,
            duration: 1,
            ease: 'back.out(1.7)'
        });
        
        gsap.from('.hero-title', {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out'
        });
        
        gsap.from('.hero-subtitle', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.6,
            ease: 'power3.out'
        });
        
        gsap.from('.cta-button', {
            opacity: 0,
            y: 20,
            duration: 1,
            delay: 0.9,
            ease: 'power3.out'
        });
        
        // 服务卡片动画
        gsap.from('.service-card', {
            scrollTrigger: {
                trigger: '.services',
                start: 'top 80%'
            },
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 0.8,
            ease: 'power3.out'
        });
        
        // 作品卡片动画
        gsap.from('.work-item', {
            scrollTrigger: {
                trigger: '.featured-work',
                start: 'top 80%'
            },
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 0.8,
            ease: 'power3.out'
        });
        
        // CTA区域动画
        gsap.from('.cta-content', {
            scrollTrigger: {
                trigger: '.cta-section',
                start: 'top 80%'
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out'
        });
        
        // Bento Grid动画
        if (document.querySelector('.bento-grid')) {
            gsap.from('.bento-item', {
                scrollTrigger: {
                    trigger: '.bento-grid',
                    start: 'top 80%'
                },
                opacity: 0,
                y: 50,
                stagger: 0.2,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
        
        // 时间轴动画
        if (document.querySelector('.timeline')) {
            gsap.from('.timeline-item', {
                scrollTrigger: {
                    trigger: '.timeline',
                    start: 'top 80%'
                },
                opacity: 0,
                y: 50,
                stagger: 0.2,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
        
        // 技能跑马灯动画
        if (document.querySelector('.marquee-container')) {
            gsap.from('.marquee-container', {
                scrollTrigger: {
                    trigger: '.marquee-container',
                    start: 'top 80%'
                },
                opacity: 0,
                y: 50,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
        
        // 联系表单动画
        if (document.querySelector('.contact-form')) {
            gsap.from('.contact-form', {
                scrollTrigger: {
                    trigger: '.contact-form',
                    start: 'top 80%'
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: 'power3.out'
            });
        }
        
        // 作品案例动画
        if (document.querySelector('.portfolio-grid')) {
            gsap.from('.portfolio-item', {
                scrollTrigger: {
                    trigger: '.portfolio-grid',
                    start: 'top 80%'
                },
                opacity: 0,
                y: 50,
                stagger: 0.1,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
    }
}

// 页面加载完成后执行动画
document.addEventListener('DOMContentLoaded', animateOnLoad);

// 作品筛选功能
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // 移除所有按钮的active类
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // 添加当前按钮的active类
                button.classList.add('active');
                
                const filter = button.getAttribute('data-filter');
                
                // 筛选作品
                portfolioItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        // 添加淡入动画
                        gsap.fromTo(item, 
                            { opacity: 0, y: 20 },
                            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
                        );
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
}

// 初始化作品筛选
if (document.querySelector('.filter-btn')) {
    initPortfolioFilter();
}

// 表单提交处理
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // 简单的表单验证
            if (!data.name || !data.email || !data.service) {
                alert('请填写必填字段');
                return;
            }
            
            // 模拟表单提交
            alert('表单提交成功！我们会尽快与您联系。');
            contactForm.reset();
        });
    }
}

// 初始化联系表单
if (document.querySelector('.contact-form')) {
    initContactForm();
}

// 平滑滚动
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 初始化平滑滚动
initSmoothScroll();