// Version 3: Minimalist Clean Dashboard
document.addEventListener('DOMContentLoaded', function () {
    console.log('门店管理系统 V3 已加载');

    // Menu button
    const menuBtn = document.getElementById('menuBtn');
    menuBtn.addEventListener('click', () => {
        console.log('打开菜单');
        showMenu();
    });

    // Profile button
    const profileBtn = document.getElementById('profileBtn');
    profileBtn.addEventListener('click', () => {
        console.log('打开个人资料');
    });

    // Status items
    const statusItems = document.querySelectorAll('.status-item');
    statusItems.forEach(item => {
        item.addEventListener('click', function () {
            if (this.classList.contains('pending')) {
                this.classList.remove('pending');
                this.classList.add('completed');
                updateStatusBar();
            }
        });
    });

    // Metric cards
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach(card => {
        card.addEventListener('click', function () {
            const metricName = this.querySelector('.metric-name').textContent;
            console.log(`查看指标详情: ${metricName}`);
        });
    });

    // Alert items
    const alertItems = document.querySelectorAll('.alert-item');
    alertItems.forEach(item => {
        item.addEventListener('click', function (e) {
            if (!e.target.closest('.alert-action')) {
                const title = this.querySelector('.alert-title').textContent;
                console.log(`查看预警: ${title}`);
            }
        });

        const actionBtn = item.querySelector('.alert-action');
        actionBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            const parent = this.closest('.alert-item');
            parent.style.opacity = '0';
            parent.style.transform = 'translateX(100%)';
            setTimeout(() => {
                parent.remove();
                updateAlertBadge();
            }, 300);
        });
    });

    // Task items
    const taskItems = document.querySelectorAll('.task-item');
    taskItems.forEach(item => {
        item.addEventListener('click', function () {
            const checkbox = this.querySelector('.task-checkbox');
            checkbox.checked = !checkbox.checked;
            updateTaskCount();
        });
    });

    // View all tasks
    const viewAllTasks = document.querySelector('.view-all-tasks');
    viewAllTasks.addEventListener('click', () => {
        console.log('查看全部任务');
    });

    // Team filter
    const teamFilter = document.querySelector('.team-filter');
    teamFilter.addEventListener('change', function () {
        filterTeam(this.value);
    });

    // Team cards
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(card => {
        card.addEventListener('click', function () {
            const name = this.querySelector('.team-member-name').textContent;
            console.log(`查看团队成员: ${name}`);
        });
    });

    // View all team
    const viewAllTeam = document.querySelector('.view-all-team');
    viewAllTeam.addEventListener('click', () => {
        console.log('查看全部团队成员');
    });

    // Quick action buttons
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const action = this.querySelector('span').textContent;
            console.log(`快速操作: ${action}`);
        });
    });

    // Floating notification
    const floatingNotif = document.getElementById('floatingNotif');
    floatingNotif.addEventListener('click', () => {
        console.log('打开通知中心');
        showNotifications();
    });

    // Tab bar
    const tabItems = document.querySelectorAll('.tab-item');
    tabItems.forEach(tab => {
        tab.addEventListener('click', function () {
            tabItems.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            const tabName = this.querySelector('span').textContent;
            console.log(`切换标签: ${tabName}`);
        });
    });

    // Helper functions
    function updateStatusBar() {
        const completed = document.querySelectorAll('.status-item.completed').length;
        const total = document.querySelectorAll('.status-item').length;

        if (completed === total) {
            setTimeout(() => {
                alert('✅ 今日必做任务全部完成！');
            }, 300);
        }
    }

    function updateAlertBadge() {
        const count = document.querySelectorAll('.alert-item').length;
        const badge = document.querySelector('.alert-badge');

        if (count === 0) {
            badge.textContent = '0';
            badge.style.background = 'var(--success)';
        } else {
            badge.textContent = count;
        }
    }

    function updateTaskCount() {
        const total = document.querySelectorAll('.task-checkbox').length;
        const completed = document.querySelectorAll('.task-checkbox:checked').length;
        const pending = total - completed;

        const taskCount = document.querySelector('.task-count');
        taskCount.textContent = `${pending}项`;

        const viewAllBtn = document.querySelector('.view-all-tasks');
        viewAllBtn.textContent = `查看全部${total}项任务`;
    }

    function filterTeam(filter) {
        const teamCards = document.querySelectorAll('.team-card');

        teamCards.forEach(card => {
            if (filter === '全部') {
                card.style.display = 'block';
            } else if (filter === '优秀') {
                card.style.display = card.classList.contains('excellent') ? 'block' : 'none';
            } else if (filter === '需关注') {
                card.style.display = card.classList.contains('attention') ? 'block' : 'none';
            }
        });
    }

    function showMenu() {
        const menuItems = [
            '首页',
            '门店管理',
            '数据分析',
            '团队管理',
            '培训中心',
            '设置'
        ];

        const menuList = menuItems.map((item, i) => `${i + 1}. ${item}`).join('\n');
        alert(`菜单:\n\n${menuList}`);
    }

    function showNotifications() {
        const notifications = [
            '低库存预警 (3条)',
            '任务提醒 (2条)',
            '系统消息 (5条)',
            '团队动态 (8条)'
        ];

        const notifList = notifications.join('\n');
        alert(`通知中心:\n\n${notifList}`);

        // Clear notification count
        const notifCount = document.querySelector('.notification-count');
        notifCount.textContent = '0';
        notifCount.style.opacity = '0';
    }

    // Animate circular progress on load
    function animateCircularProgress() {
        const progressBar = document.querySelector('.progress-bar');
        const percent = 78;
        const circumference = 2 * Math.PI * 90;
        const offset = circumference - (percent / 100) * circumference;

        progressBar.style.strokeDashoffset = circumference;

        setTimeout(() => {
            progressBar.style.strokeDashoffset = offset;
        }, 100);
    }

    animateCircularProgress();

    // Simulate real-time updates
    setInterval(() => {
        updateMetrics();
    }, 30000);

    function updateMetrics() {
        const metricValue = document.querySelector('.metric-value');
        const currentValue = parseInt(metricValue.textContent.replace(',', ''));
        const increment = Math.floor(Math.random() * 5) + 1;
        const newValue = currentValue + increment;

        // Animate value change
        animateNumber(metricValue, currentValue, newValue, 1000);

        // Update percentage
        const target = 1600;
        const newPercent = Math.min(Math.round((newValue / target) * 100), 100);
        const percentText = document.querySelector('.progress-percent');
        const submetricValue = document.querySelector('.submetric-value');

        animateNumber(percentText, parseInt(percentText.textContent), newPercent, 1000);
        submetricValue.textContent = `${newPercent}%`;

        // Update circular progress
        const progressBar = document.querySelector('.progress-bar');
        const circumference = 2 * Math.PI * 90;
        const offset = circumference - (newPercent / 100) * circumference;
        progressBar.style.strokeDashoffset = offset;
    }

    function animateNumber(element, start, end, duration) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }

            if (element.classList.contains('metric-value')) {
                element.textContent = Math.round(current).toLocaleString();
            } else {
                element.textContent = Math.round(current);
            }
        }, 16);
    }

    // Add subtle parallax effect to hero section
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const heroVisual = document.querySelector('.hero-visual');

                if (heroVisual && scrolled < 300) {
                    heroVisual.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 - scrolled * 0.0005})`;
                    heroVisual.style.opacity = 1 - scrolled * 0.003;
                }

                ticking = false;
            });

            ticking = true;
        }
    });

    // Add haptic-like feedback for interactions
    function addHapticFeedback(element) {
        element.style.transform = 'scale(0.95)';
        setTimeout(() => {
            element.style.transform = '';
        }, 100);
    }

    // Apply to all clickable elements
    document.querySelectorAll('button, .metric-card, .alert-item, .task-item, .team-card').forEach(el => {
        el.addEventListener('click', function () {
            addHapticFeedback(this);
        });
    });
});
