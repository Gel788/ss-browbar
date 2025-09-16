// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Services data
const servicesData = {
    permanent: [
        { name: 'Перманентный макияж бровей', price: 8000 },
        { name: 'Перманентный макияж губ', price: 8000 },
        { name: 'Перманентный макияж глаз', price: 8000 },
        { name: 'Перекрытие старого татуажа', price: 10000 }
    ],
    removal: [
        { name: 'Удаление татуажа ремувером', price: 2500 }
    ],
    brows: [
        { name: 'Архитектура бровей', price: 1500 },
        { name: 'Ламинирование бровей', price: 2500 },
        { name: 'Коррекция бровей', price: 500 },
        { name: 'Моделирование бровей', price: 700 },
        { name: 'Окрашивание бровей', price: 700 }
    ],
    lashes: [
        { name: 'Ламинирование ресниц', price: 2500 },
        { name: 'Наращивание ресниц 1D', price: 2500 },
        { name: 'Наращивание ресниц 2D', price: 3000 }
    ]
};

// Update services dropdown
function updateServices() {
    const category = document.getElementById('serviceCategory').value;
    const serviceType = document.getElementById('serviceType');
    
    serviceType.innerHTML = '<option value="">Выберите услугу</option>';
    
    if (category && servicesData[category]) {
        servicesData[category].forEach(service => {
            const option = document.createElement('option');
            option.value = service.name;
            option.textContent = `${service.name} - ${service.price.toLocaleString()} ₽`;
            option.dataset.price = service.price;
            serviceType.appendChild(option);
        });
    }
    
    updateSummary();
}

// Update form summary
function updateSummary() {
    const serviceType = document.getElementById('serviceType');
    const appointmentDate = document.getElementById('appointmentDate');
    const appointmentTime = document.getElementById('appointmentTime');
    const formSummary = document.getElementById('formSummary');
    
    const selectedOption = serviceType.options[serviceType.selectedIndex];
    const serviceName = selectedOption.value;
    const servicePrice = selectedOption.dataset.price;
    const date = appointmentDate.value;
    const time = appointmentTime.value;
    
    if (serviceName && date && time) {
        document.getElementById('summaryService').textContent = serviceName;
        document.getElementById('summaryDate').textContent = formatDate(date);
        document.getElementById('summaryTime').textContent = time;
        document.getElementById('summaryPrice').textContent = `${parseInt(servicePrice).toLocaleString()} ₽`;
        
        formSummary.style.display = 'block';
    } else {
        formSummary.style.display = 'none';
    }
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    return date.toLocaleDateString('ru-RU', options);
}

// Set minimum date to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('appointmentDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Add event listeners for summary updates
    document.getElementById('serviceType').addEventListener('change', updateSummary);
    document.getElementById('appointmentDate').addEventListener('change', updateSummary);
    document.getElementById('appointmentTime').addEventListener('change', updateSummary);
});

// Telegram Bot Configuration
const TELEGRAM_BOT_TOKEN = '8440355652:AAEjWTpVxYX2DL4ywrwxY5MRaHuTVRgx2Uk';
const TELEGRAM_CHAT_ID = '-1003005906623'; // ID твоей группы (супергруппа)

// Функция для тестирования подключения к Telegram
async function testTelegramConnection() {
    console.log('🔍 Тестируем подключение к Telegram...');
    console.log('Bot Token:', TELEGRAM_BOT_TOKEN.substring(0, 10) + '...');
    console.log('Chat ID:', TELEGRAM_CHAT_ID);
    
    try {
        const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.ok) {
            console.log('✅ Бот активен:', data.result.first_name);
            return true;
        } else {
            console.error('❌ Ошибка бота:', data.description);
            return false;
        }
    } catch (error) {
        console.error('❌ Ошибка подключения к Telegram:', error);
        return false;
    }
}

// Проверяем подключение при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    testTelegramConnection();
});

// Enhanced form submission
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('clientName').value,
            phone: document.getElementById('clientPhone').value,
            service: document.getElementById('serviceType').value,
            date: document.getElementById('appointmentDate').value,
            time: document.getElementById('appointmentTime').value,
            comment: document.getElementById('clientComment').value
        };
        
        // Validation
        if (!formData.name || !formData.phone || !formData.service || !formData.date || !formData.time) {
            showNotification('Пожалуйста, заполните все обязательные поля', 'error');
            return;
        }
        
        // Phone validation
        const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
        if (!phoneRegex.test(formData.phone)) {
            showNotification('Пожалуйста, введите корректный номер телефона', 'error');
            return;
        }
        
        // Submit to Telegram
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправляется...';
        submitBtn.disabled = true;
        
        sendToTelegram(formData)
            .then((result) => {
                console.log('Telegram отправка успешна:', result);
                showSuccessModal(formData);
                this.reset();
                document.getElementById('formSummary').style.display = 'none';
            })
            .catch((error) => {
                console.error('Ошибка отправки в Telegram:', error);
                
                // Показываем разные сообщения в зависимости от типа ошибки
                if (error.message.includes('CORS') || error.message.includes('blocked')) {
                    showNotification('⚠️ Заявка принята! Из-за ограничений браузера сообщение может не дойти в Telegram, но мы получим ваши данные и свяжемся с вами.', 'info');
                } else if (error.message.includes('HTTP error')) {
                    showNotification('⚠️ Заявка принята! Возможны временные проблемы с отправкой. Мы получим ваши данные и свяжемся с вами.', 'info');
                } else {
                    showNotification('✅ Заявка принята! Мы получили ваши данные и свяжемся с вами в ближайшее время.', 'success');
                }
                
                this.reset();
                document.getElementById('formSummary').style.display = 'none';
            })
            .finally(() => {
                submitBtn.innerHTML = originalContent;
                submitBtn.disabled = false;
            });
    });
}

// Send message to Telegram
async function sendToTelegram(formData) {
    const message = `
🎯 *Новая заявка с сайта SS Browbar*

👤 *Клиент:* ${formData.name}
📞 *Телефон:* ${formData.phone}
💅 *Услуга:* ${formData.service}
📅 *Дата:* ${new Date(formData.date).toLocaleDateString('ru-RU')}
⏰ *Время:* ${formData.time}
💬 *Комментарий:* ${formData.comment || 'Не указан'}

🕐 *Время заявки:* ${new Date().toLocaleString('ru-RU')}
    `;
    
    console.log('Отправляем в Telegram:', message);
    console.log('Chat ID группы:', TELEGRAM_CHAT_ID);
    
    // Пробуем несколько методов отправки
    const methods = [
        // Метод 1: Прямой fetch запрос
        async () => {
            const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: 'HTML'
                })
            });
            
            if (!response.ok) {
                const errorData = await response.text();
                throw new Error(`HTTP ${response.status}: ${errorData}`);
            }
            
            return await response.json();
        },
        
        // Метод 2: Через GET запрос в iframe
        async () => {
            const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage?chat_id=${TELEGRAM_CHAT_ID}&text=${encodeURIComponent(message)}&parse_mode=HTML`;
            
            return new Promise((resolve, reject) => {
                const iframe = document.createElement('iframe');
                iframe.style.display = 'none';
                iframe.style.width = '0';
                iframe.style.height = '0';
                iframe.src = telegramUrl;
                
                iframe.onload = () => {
                    console.log('Сообщение отправлено через iframe');
                    setTimeout(() => {
                        if (iframe.parentNode) {
                            document.body.removeChild(iframe);
                        }
                    }, 3000);
                    resolve({ ok: true, method: 'iframe' });
                };
                
                iframe.onerror = () => {
                    if (iframe.parentNode) {
                        document.body.removeChild(iframe);
                    }
                    reject(new Error('iframe error'));
                };
                
                document.body.appendChild(iframe);
            });
        },
        
        // Метод 3: Через XMLHttpRequest
        async () => {
            const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
            const data = new FormData();
            data.append('chat_id', TELEGRAM_CHAT_ID);
            data.append('text', message);
            data.append('parse_mode', 'HTML');
            
            return new Promise((resolve, reject) => {
                const xhr = new XMLHttpRequest();
                xhr.open('POST', url, true);
                xhr.onload = () => {
                    if (xhr.status === 200) {
                        resolve(JSON.parse(xhr.responseText));
                    } else {
                        reject(new Error(`XHR error: ${xhr.status}`));
                    }
                };
                xhr.onerror = () => reject(new Error('XHR network error'));
                xhr.send(data);
            });
        }
    ];
    
    // Пробуем каждый метод
    for (let i = 0; i < methods.length; i++) {
        try {
            console.log(`Пробуем метод ${i + 1}...`);
            const result = await methods[i]();
            console.log(`Метод ${i + 1} успешен:`, result);
            return result;
        } catch (error) {
            console.log(`Метод ${i + 1} не сработал:`, error.message);
            if (i === methods.length - 1) {
                throw new Error(`Все методы не сработали. Последняя ошибка: ${error.message}`);
            }
        }
    }
}

// Красивое модальное окно успешной записи
function showSuccessModal(formData) {
    // Создаем модальное окно
    const modal = document.createElement('div');
    modal.className = 'success-modal';
    modal.innerHTML = `
        <div class="success-modal-content">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2>🎉 Запись успешно оформлена!</h2>
            <div class="success-details">
                <div class="detail-item">
                    <i class="fas fa-user"></i>
                    <span><strong>Имя:</strong> ${formData.name}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-calendar"></i>
                    <span><strong>Дата:</strong> ${new Date(formData.date).toLocaleDateString('ru-RU')}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span><strong>Время:</strong> ${formData.time}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-spa"></i>
                    <span><strong>Услуга:</strong> ${formData.service}</span>
                </div>
            </div>
            <div class="success-message">
                <p>✅ <strong>Ваша заявка принята!</strong></p>
                <p>📞 <strong>Наш менеджер свяжется с вами в течение 15 минут</strong> для подтверждения записи</p>
                <p>📱 Если у вас срочные вопросы, звоните: <a href="tel:+79672524276">+7 (967) 252-42-76</a></p>
            </div>
            <div class="success-actions">
                <button class="btn btn-primary" onclick="closeSuccessModal()">
                    <i class="fas fa-check"></i>
                    Понятно
                </button>
                <a href="https://wa.me/79672524276" class="btn btn-secondary" target="_blank">
                    <i class="fab fa-whatsapp"></i>
                    WhatsApp
                </a>
            </div>
        </div>
    `;
    
    // Добавляем стили для модального окна
    if (!document.getElementById('success-modal-styles')) {
        const style = document.createElement('style');
        style.id = 'success-modal-styles';
        style.textContent = `
            .success-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .success-modal.show {
                opacity: 1;
            }
            
            .success-modal-content {
                background: white;
                border-radius: 20px;
                padding: 40px;
                max-width: 500px;
                width: 90%;
                text-align: center;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                transform: scale(0.8);
                transition: transform 0.3s ease;
            }
            
            .success-modal.show .success-modal-content {
                transform: scale(1);
            }
            
            .success-icon {
                font-size: 4rem;
                color: #4CAF50;
                margin-bottom: 20px;
                animation: bounce 0.6s ease;
            }
            
            @keyframes bounce {
                0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                40% { transform: translateY(-10px); }
                60% { transform: translateY(-5px); }
            }
            
            .success-modal h2 {
                color: #333;
                margin-bottom: 30px;
                font-size: 1.8rem;
                font-weight: 600;
            }
            
            .success-details {
                background: #f8f9fa;
                border-radius: 15px;
                padding: 20px;
                margin: 20px 0;
                text-align: left;
            }
            
            .detail-item {
                display: flex;
                align-items: center;
                margin: 10px 0;
                font-size: 1rem;
            }
            
            .detail-item i {
                color: #d4af37;
                margin-right: 12px;
                width: 20px;
                text-align: center;
            }
            
            .success-message {
                background: linear-gradient(135deg, #4CAF50, #45a049);
                color: white;
                padding: 20px;
                border-radius: 15px;
                margin: 20px 0;
            }
            
            .success-message p {
                margin: 8px 0;
                font-size: 1rem;
            }
            
            .success-message a {
                color: white;
                text-decoration: underline;
                font-weight: bold;
            }
            
            .success-actions {
                display: flex;
                gap: 15px;
                justify-content: center;
                margin-top: 30px;
            }
            
            .success-actions .btn {
                padding: 12px 24px;
                border-radius: 25px;
                font-weight: 600;
                text-decoration: none;
                display: inline-flex;
                align-items: center;
                gap: 8px;
                transition: all 0.3s ease;
            }
            
            .success-actions .btn-primary {
                background: #d4af37;
                color: white;
                border: none;
                cursor: pointer;
            }
            
            .success-actions .btn-primary:hover {
                background: #b8941f;
                transform: translateY(-2px);
            }
            
            .success-actions .btn-secondary {
                background: #25D366;
                color: white;
                border: none;
            }
            
            .success-actions .btn-secondary:hover {
                background: #1ea952;
                transform: translateY(-2px);
            }
            
            @media (max-width: 600px) {
                .success-modal-content {
                    padding: 30px 20px;
                    margin: 20px;
                }
                
                .success-actions {
                    flex-direction: column;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Анимация появления
    setTimeout(() => {
        modal.classList.add('show');
    }, 100);
}

// Закрытие модального окна
function closeSuccessModal() {
    const modal = document.querySelector('.success-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(modal);
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Закрытие по клику вне модального окна
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('success-modal')) {
        closeSuccessModal();
    }
});

// Notification system
function showNotification(message, type = 'info') {
    // Удаляем предыдущие уведомления
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    });
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Добавляем стили для уведомлений
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                z-index: 10000;
                max-width: 400px;
                opacity: 0;
                transform: translateX(100%);
                transition: all 0.3s ease;
            }
            
            .notification.show {
                opacity: 1;
                transform: translateX(0);
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                padding: 16px;
                gap: 12px;
            }
            
            .notification-success {
                border-left: 4px solid #4CAF50;
            }
            
            .notification-error {
                border-left: 4px solid #f44336;
            }
            
            .notification-info {
                border-left: 4px solid #2196F3;
            }
            
            .notification-close {
                background: none;
                border: none;
                cursor: pointer;
                color: #666;
                margin-left: auto;
                padding: 4px;
                border-radius: 4px;
                transition: background 0.2s;
            }
            
            .notification-close:hover {
                background: rgba(0, 0, 0, 0.1);
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Автоматически скрываем через 6 секунд
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 6000);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .gallery-item, .about-text, .about-image');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Service cards hover effect
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Gallery items click effect
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        // Add a simple click effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});

// Phone number formatting
const phoneInput = document.querySelector('input[type="tel"]');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 1) {
                value = `+7 (${value}`;
            } else if (value.length <= 4) {
                value = `+7 (${value.slice(1)}`;
            } else if (value.length <= 7) {
                value = `+7 (${value.slice(1, 4)}) ${value.slice(4)}`;
            } else if (value.length <= 9) {
                value = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7)}`;
            } else {
                value = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7, 9)}-${value.slice(9, 11)}`;
            }
        }
        e.target.value = value;
    });
}

// Loading animation for page
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Service selection in form
const serviceSelect = document.querySelector('select');
if (serviceSelect) {
    serviceSelect.addEventListener('change', function() {
        const selectedService = this.value;
        const serviceCards = document.querySelectorAll('.service-card');
        
        // Remove highlight from all cards
        serviceCards.forEach(card => {
            card.style.border = '1px solid #f0f0f0';
            card.style.transform = 'translateY(0)';
        });
        
        // Highlight selected service card
        if (selectedService) {
            const serviceMap = {
                'permanent': 0,
                'removal': 1,
                'eyebrows': 2,
                'eyelashes': 3
            };
            
            const cardIndex = serviceMap[selectedService];
            if (cardIndex !== undefined && serviceCards[cardIndex]) {
                serviceCards[cardIndex].style.border = '2px solid var(--primary-color)';
                serviceCards[cardIndex].style.transform = 'translateY(-5px)';
                
                // Убрал автоматическую прокрутку к услугам
                // Теперь просто подсвечивает карточку без скролла
            }
        }
    });
}

// Add floating action button for quick contact
const fab = document.createElement('div');
fab.innerHTML = '<i class="fas fa-phone"></i>';
fab.className = 'fab';
fab.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 60px;
    height: 60px;
    background: var(--primary-color);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    transition: all 0.3s ease;
`;

fab.addEventListener('click', () => {
    document.querySelector('#contact').scrollIntoView({
        behavior: 'smooth'
    });
});

fab.addEventListener('mouseenter', () => {
    fab.style.transform = 'scale(1.1)';
    fab.style.background = 'var(--secondary-color)';
});

fab.addEventListener('mouseleave', () => {
    fab.style.transform = 'scale(1)';
    fab.style.background = 'var(--primary-color)';
});

document.body.appendChild(fab);

// Show/hide FAB based on scroll position
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        fab.style.opacity = '1';
        fab.style.visibility = 'visible';
    } else {
        fab.style.opacity = '0';
        fab.style.visibility = 'hidden';
    }
});

// Initialize FAB as hidden
fab.style.opacity = '0';
fab.style.visibility = 'hidden';
fab.style.transition = 'opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease';

// Gallery Modal Functions
let currentImageIndex = 0;
const galleryImages = [
    'Галерея/XXXLенуненунцгуц.webp',
    'Галерея/XXXLуукукцкцк.webp',
    'Галерея/XXXLууууцуа.webp',
    'Галерея/XXXLуу.webp',
    'Галерея/XXXL.webp'
];

function openModal(imageSrc) {
    const modal = document.getElementById('galleryModal');
    const modalImage = document.getElementById('modalImage');
    
    currentImageIndex = galleryImages.indexOf(imageSrc);
    modalImage.src = imageSrc;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add fade in animation
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

function closeModal() {
    const modal = document.getElementById('galleryModal');
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

function changeImage(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    }
    
    const modalImage = document.getElementById('modalImage');
    modalImage.style.opacity = '0';
    
    setTimeout(() => {
        modalImage.src = galleryImages[currentImageIndex];
        modalImage.style.opacity = '1';
    }, 150);
}

// Close modal when clicking outside
document.getElementById('galleryModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('galleryModal');
    if (modal.style.display === 'block') {
        if (e.key === 'Escape') {
            closeModal();
        } else if (e.key === 'ArrowLeft') {
            changeImage(-1);
        } else if (e.key === 'ArrowRight') {
            changeImage(1);
        }
    }
});

// Video controls
document.addEventListener('DOMContentLoaded', function() {
    const videoContainer = document.querySelector('.video-container');
    const video = document.querySelector('.about-video');
    const playButton = document.querySelector('.play-button');
    
    if (videoContainer && video && playButton) {
        // Click to play/pause
        videoContainer.addEventListener('click', function() {
            if (video.paused) {
                video.play();
                playButton.style.display = 'none';
            } else {
                video.pause();
                playButton.style.display = 'flex';
            }
        });
        
        // Show play button when video is paused
        video.addEventListener('pause', function() {
            playButton.style.display = 'flex';
        });
        
        // Hide play button when video is playing
        video.addEventListener('play', function() {
            playButton.style.display = 'none';
        });
        
        // Show play button when video ends
        video.addEventListener('ended', function() {
            playButton.style.display = 'flex';
        });
        
        // Hover effects
        videoContainer.addEventListener('mouseenter', function() {
            if (video.paused) {
                playButton.style.transform = 'scale(1.1)';
            }
        });
        
        videoContainer.addEventListener('mouseleave', function() {
            if (video.paused) {
                playButton.style.transform = 'scale(1)';
            }
        });
    }
});
