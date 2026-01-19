// Version 1: Professional Data-Driven Dashboard
document.addEventListener('DOMContentLoaded', function () {
    // Tab switching functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');

            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });

    // Notification button
    const notificationBtn = document.getElementById('notificationBtn');
    notificationBtn.addEventListener('click', () => {
        alert('通知中心：\n- 3条低库存预警\n- 2条任务提醒\n- 5条系统消息');
    });

    // Message button
    const messageBtn = document.getElementById('messageBtn');
    messageBtn.addEventListener('click', () => {
        alert('消息中心：\n- 来自区域经理的3条新消息\n- 2条团队通知');
    });

    // Action cards click handlers
    const actionCards = document.querySelectorAll('.action-card');
    actionCards.forEach(card => {
        card.addEventListener('click', function () {
            const label = this.querySelector('.action-label').textContent;

            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                width: 100%;
                height: 100%;
                top: 0;
                left: 0;
                background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%);
                border-radius: inherit;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);

            // Simulate navigation
            setTimeout(() => {
                console.log(`导航到: ${label}`);
            }, 300);
        });
    });

    // Alert action buttons
    const alertActions = document.querySelectorAll('.alert-action');
    alertActions.forEach(button => {
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            const alertItem = this.closest('.alert-item');
            const title = alertItem.querySelector('.alert-title').textContent;

            // Animate removal
            alertItem.style.transform = 'translateX(100%)';
            alertItem.style.opacity = '0';
            setTimeout(() => {
                alertItem.remove();
                updateAlertCount();
            }, 300);
        });
    });

    // Task checkbox handlers
    const taskCheckboxes = document.querySelectorAll('.task-checkbox');
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function () {
            const taskItem = this.closest('.task-item');
            if (this.checked) {
                taskItem.style.opacity = '0.6';
            } else {
                taskItem.style.opacity = '1';
            }
            updateTaskCount();
        });
    });

    // Store card click handlers
    const storeCards = document.querySelectorAll('.store-card');
    storeCards.forEach(card => {
        card.addEventListener('click', function () {
            const storeName = this.querySelector('.store-name').textContent;
            console.log(`查看门店详情: ${storeName}`);
        });
    });

    // View all stores button
    const viewAllBtn = document.querySelector('.view-all-btn');
    viewAllBtn.addEventListener('click', () => {
        console.log('查看全部门店列表');
    });

    // Bottom navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function () {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            const navText = this.querySelector('span').textContent;
            console.log(`导航到: ${navText}`);
        });
    });

    // Date selector
    const dateSelector = document.querySelector('.date-selector');
    dateSelector.addEventListener('click', () => {
        alert('选择日期范围');
    });

    // Helper functions
    function updateAlertCount() {
        const alertCount = document.querySelectorAll('#alerts .alert-item').length;
        const alertTab = document.querySelector('[data-tab="alerts"] .tab-count');
        alertTab.textContent = alertCount;

        const notificationBadge = document.querySelector('.notification-btn .badge');
        notificationBadge.textContent = alertCount + 2; // +2 for other notifications
    }

    function updateTaskCount() {
        const incompleteTasks = document.querySelectorAll('.task-checkbox:not(:checked)').length;
        const taskTab = document.querySelector('[data-tab="tasks"] .tab-count');
        taskTab.textContent = incompleteTasks;
    }

    // Add ripple animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            from {
                transform: scale(0);
                opacity: 1;
            }
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Simulate real-time data updates
    setInterval(() => {
        updateKPIValues();
    }, 30000); // Update every 30 seconds

    function updateKPIValues() {
        // Simulate small changes in KPI values
        const kpiValue = document.querySelector('.kpi-card.primary .value-number');
        const currentValue = parseInt(kpiValue.textContent.replace(',', ''));
        const newValue = currentValue + Math.floor(Math.random() * 10);
        kpiValue.textContent = newValue.toLocaleString();

        // Update progress
        const progressFill = document.querySelector('.progress-fill');
        const target = 1600;
        const percentage = Math.min((newValue / target) * 100, 100);
        progressFill.style.width = percentage + '%';

        const progressText = document.querySelector('.progress-text');
        progressText.textContent = `目标: ${target.toLocaleString()}台 (${Math.round(percentage)}%)`;
    }

    console.log('门店管理系统 V1 已加载');
});
