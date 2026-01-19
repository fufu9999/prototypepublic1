// Version 2: Modern Card-Based Dashboard
document.addEventListener('DOMContentLoaded', function () {
    console.log('门店管理系统 V2 已加载');

    // Header icon interactions
    const searchBtn = document.getElementById('searchBtn');
    const bellBtn = document.getElementById('bellBtn');

    searchBtn.addEventListener('click', () => {
        console.log('打开搜索');
        animateClick(searchBtn);
    });

    bellBtn.addEventListener('click', () => {
        console.log('打开通知中心');
        animateClick(bellBtn);
        // Remove notification dot
        const dot = bellBtn.querySelector('.notification-dot');
        if (dot) {
            dot.style.animation = 'none';
            setTimeout(() => dot.remove(), 300);
        }
    });

    // Daily actions
    const dailyActions = document.querySelectorAll('.daily-action');
    dailyActions.forEach(action => {
        action.addEventListener('click', function () {
            if (this.classList.contains('pending')) {
                this.classList.remove('pending');
                this.classList.add('completed');

                const timeSpan = this.querySelector('.action-time');
                const now = new Date();
                timeSpan.textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')} 完成`;

                updateCompletionBadge();

                // Celebration animation
                createConfetti(this);
            }
        });
    });

    // View details button
    const viewDetailsBtn = document.querySelector('.view-details-btn');
    viewDetailsBtn.addEventListener('click', () => {
        console.log('查看业绩详情');
    });

    // Quick access buttons
    const quickBtns = document.querySelectorAll('.quick-btn');
    quickBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const label = this.querySelector('.quick-label').textContent;
            console.log(`快速访问: ${label}`);
            animateClick(this);
        });
    });

    // Alert cards
    const alertCards = document.querySelectorAll('.alert-card');
    alertCards.forEach(card => {
        card.addEventListener('click', function () {
            const message = this.querySelector('.alert-message').textContent;
            console.log(`查看预警: ${message}`);
        });

        const ctaBtn = card.querySelector('.alert-cta');
        ctaBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            const parent = this.closest('.alert-card');
            parent.style.transform = 'translateX(100%)';
            parent.style.opacity = '0';
            setTimeout(() => {
                parent.remove();
                updateAlertCount();
            }, 300);
        });
    });

    // Store filter
    const storeFilter = document.querySelector('.store-filter');
    storeFilter.addEventListener('change', function () {
        console.log(`切换门店: ${this.value}`);
        filterTeamMembers(this.value);
    });

    // Team member cards
    const memberCards = document.querySelectorAll('.team-member-card');
    memberCards.forEach(card => {
        card.addEventListener('click', function () {
            const name = this.querySelector('.member-name').textContent;
            console.log(`查看促销员详情: ${name}`);
        });
    });

    // View all team button
    const viewAllTeamBtn = document.querySelector('.view-all-team-btn');
    viewAllTeamBtn.addEventListener('click', () => {
        console.log('查看全部促销员');
    });

    // Message items
    const messageItems = document.querySelectorAll('.message-item');
    messageItems.forEach(item => {
        item.addEventListener('click', function () {
            this.classList.remove('unread');
            const indicator = this.querySelector('.unread-indicator');
            if (indicator) {
                indicator.style.opacity = '0';
                setTimeout(() => indicator.remove(), 300);
            }

            const sender = this.querySelector('.message-sender').textContent;
            console.log(`打开消息: ${sender}`);
        });
    });

    // View all messages
    const viewAllLink = document.querySelector('.view-all-link');
    viewAllLink.addEventListener('click', () => {
        console.log('查看全部消息');
    });

    // Floating Action Button
    const fab = document.getElementById('fabBtn');
    fab.addEventListener('click', () => {
        showQuickActions();
    });

    // Bottom navigation
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            navBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const navText = this.querySelector('span').textContent;
            console.log(`导航到: ${navText}`);
        });
    });

    // Helper functions
    function updateCompletionBadge() {
        const total = document.querySelectorAll('.daily-action').length;
        const completed = document.querySelectorAll('.daily-action.completed').length;
        const badge = document.querySelector('.completion-badge');
        badge.textContent = `${completed}/${total} 完成`;

        if (completed === total) {
            badge.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
            badge.style.color = 'white';

            // Celebration
            setTimeout(() => {
                alert('🎉 恭喜！今日必做任务全部完成！');
            }, 500);
        }
    }

    function updateAlertCount() {
        const count = document.querySelectorAll('.alert-card').length;
        const countBadge = document.querySelector('.alert-count');
        countBadge.textContent = `${count}条`;

        if (count === 0) {
            countBadge.textContent = '无预警';
            countBadge.style.background = 'var(--success-light)';
            countBadge.style.color = 'var(--success)';
        }
    }

    function animateClick(element) {
        element.style.transform = 'scale(0.9)';
        setTimeout(() => {
            element.style.transform = '';
        }, 150);
    }

    function createConfetti(element) {
        const rect = element.getBoundingClientRect();
        const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];

        for (let i = 0; i < 10; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                top: ${rect.top + rect.height / 2}px;
                left: ${rect.left + rect.width / 2}px;
                pointer-events: none;
                z-index: 9999;
            `;
            document.body.appendChild(confetti);

            const angle = (Math.random() * 360) * Math.PI / 180;
            const velocity = 100 + Math.random() * 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            let x = 0, y = 0;
            const animate = () => {
                x += vx * 0.016;
                y += vy * 0.016 + 200 * 0.016;
                confetti.style.transform = `translate(${x}px, ${y}px)`;
                confetti.style.opacity = Math.max(0, 1 - y / 200);

                if (y < 200) {
                    requestAnimationFrame(animate);
                } else {
                    confetti.remove();
                }
            };
            animate();
        }
    }

    function filterTeamMembers(storeName) {
        const memberCards = document.querySelectorAll('.team-member-card');
        memberCards.forEach(card => {
            if (storeName === '全部门店') {
                card.style.display = 'flex';
            } else {
                const cardStore = card.querySelector('.member-store').textContent;
                card.style.display = cardStore === storeName ? 'flex' : 'none';
            }
        });
    }

    function showQuickActions() {
        const actions = [
            '新建巡店任务',
            '快速上报销量',
            '库存盘点',
            '发起培训'
        ];

        const actionList = actions.map((action, i) => `${i + 1}. ${action}`).join('\n');
        alert(`快速操作:\n\n${actionList}`);
    }

    // Simulate real-time updates
    setInterval(() => {
        updatePerformanceData();
    }, 30000);

    function updatePerformanceData() {
        const heroValue = document.querySelector('.hero-value');
        const currentValue = parseInt(heroValue.textContent.replace(',', ''));
        const increment = Math.floor(Math.random() * 5) + 1;
        const newValue = currentValue + increment;

        // Animate value change
        animateValue(heroValue, currentValue, newValue, 1000);

        // Update progress bar
        const target = 1600;
        const percentage = Math.min((newValue / target) * 100, 100);
        const progressFill = document.querySelector('.hero-progress-fill');
        progressFill.style.width = percentage + '%';

        const progressText = document.querySelector('.hero-progress-text');
        const remaining = Math.max(0, target - newValue);
        progressText.textContent = `目标 ${Math.round(percentage)}% · 还需 ${remaining}台`;
    }

    function animateValue(element, start, end, duration) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.round(current).toLocaleString();
        }, 16);
    }

    // Add scroll effects
    let lastScroll = 0;
    const header = document.querySelector('.floating-header');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });
});
