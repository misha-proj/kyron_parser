// ==================== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ====================
const KYRON = {
    version: '1.0.0',
    author: '@kyrong',
    data: {
        channels: [],
        chats: [],
        messages: []
    },
    settings: {
        timeout: 5,
        delay: 0.5,
        maxResults: 1000,
        autosave: true,
        format: 'excel'
    },
    history: []
};

// ==================== БАЗЫ ДАННЫХ ====================
const CHANNELS_DB = {
    'психология': [
        { name: 'psy_channel', title: 'Психология для жизни', subscribers: 125000, comments: true },
        { name: 'psychology_today', title: 'Psychology Today', subscribers: 450000, comments: true },
        { name: 'psy_blog', title: 'Блог психолога', subscribers: 89000, comments: false },
        { name: 'psycholog_ru', title: 'Психолог онлайн', subscribers: 234000, comments: true },
        { name: 'psy_life', title: 'PSY Life', subscribers: 167000, comments: true },
        { name: 'mindspace', title: 'Mind Space', subscribers: 98000, comments: false },
        { name: 'psyhelp', title: 'Психологическая помощь', subscribers: 156000, comments: true },
        { name: 'psychology_fact', title: 'Факты психологии', subscribers: 312000, comments: true },
        { name: 'psy_zone', title: 'PSY Zone', subscribers: 76000, comments: false },
        { name: 'mental_health', title: 'Mental Health', subscribers: 543000, comments: true }
    ],
    'крипта': [
        { name: 'crypto_channel', title: 'Crypto News', subscribers: 890000, comments: true },
        { name: 'bitcoin_world', title: 'Bitcoin World', subscribers: 567000, comments: true },
        { name: 'crypto_invest', title: 'Крипто Инвестор', subscribers: 234000, comments: false },
        { name: 'blockchain_tg', title: 'Blockchain TG', subscribers: 345000, comments: true },
        { name: 'crypto_tips', title: 'Crypto Tips Daily', subscribers: 178000, comments: true },
        { name: 'ethereum_news', title: 'Ethereum News', subscribers: 456000, comments: true },
        { name: 'crypto_trading', title: 'Crypto Trading', subscribers: 567000, comments: false },
        { name: 'defi_channel', title: 'DeFi World', subscribers: 234000, comments: true },
        { name: 'nft_community', title: 'NFT Community', subscribers: 123000, comments: true },
        { name: 'web3_channel', title: 'Web3 Channel', subscribers: 89000, comments: false }
    ],
    'бизнес': [
        { name: 'business_tg', title: 'Бизнес TG', subscribers: 456000, comments: true },
        { name: 'startup_news', title: 'Startup News', subscribers: 234000, comments: true },
        { name: 'investor_channel', title: 'Инвестор', subscribers: 167000, comments: false },
        { name: 'business_growth', title: 'Business Growth', subscribers: 345000, comments: true },
        { name: 'entrepreneur_tg', title: 'Entrepreneur', subscribers: 278000, comments: true },
        { name: 'money_mindset', title: 'Money Mindset', subscribers: 156000, comments: true },
        { name: 'success_story', title: 'Истории успеха', subscribers: 234000, comments: false },
        { name: 'business_tips', title: 'Business Tips', subscribers: 123000, comments: true },
        { name: 'marketing_tg', title: 'Marketing TG', subscribers: 89000, comments: true },
        { name: 'sales_channel', title: 'Sales Channel', subscribers: 67000, comments: false }
    ],
    'саморазвитие': [
        { name: 'selfdev', title: 'Саморазвитие', subscribers: 345000, comments: true },
        { name: 'growth_mindset', title: 'Growth Mindset', subscribers: 234000, comments: true },
        { name: 'success_way', title: 'Путь к успеху', subscribers: 156000, comments: false },
        { name: 'motivation_daily', title: 'Motivation Daily', subscribers: 567000, comments: true },
        { name: 'personal_growth', title: 'Personal Growth', subscribers: 278000, comments: true },
        { name: 'selfimprovement', title: 'Self Improvement', subscribers: 189000, comments: true },
        { name: 'inspiration_tg', title: 'Inspiration', subscribers: 234000, comments: false },
        { name: 'productivity', title: 'Productivity', subscribers: 167000, comments: true },
        { name: 'mindfulness', title: 'Mindfulness', subscribers: 98000, comments: true },
        { name: 'goalsetting', title: 'Goal Setting', subscribers: 123000, comments: false }
    ],
    'эзотерика': [
        { name: 'esoteric_channel', title: 'Эзотерика', subscribers: 234000, comments: true },
        { name: 'mystic_world', title: 'Mystic World', subscribers: 167000, comments: true },
        { name: 'taro_daily', title: 'Таро daily', subscribers: 89000, comments: false },
        { name: 'magic_life', title: 'Магия жизни', subscribers: 156000, comments: true },
        { name: 'astral_tg', title: 'Астрал', subscribers: 123000, comments: true },
        { name: 'spiritual_tg', title: 'Spiritual', subscribers: 98000, comments: true },
        { name: 'enlightment', title: 'Просветление', subscribers: 67000, comments: false },
        { name: 'chakras', title: 'Чакры', subscribers: 89000, comments: true },
        { name: 'meditation', title: 'Медитация', subscribers: 234000, comments: true },
        { name: 'esoterica_life', title: 'Esoterica Life', subscribers: 145000, comments: false }
    ]
};

const CHATS_DB = {
    'психология': [
        { name: 'psy_chat', title: 'Психология чат', members: 12500 },
        { name: 'psycho_talk', title: 'Psycho Talk', members: 8700 },
        { name: 'mental_chat', title: 'Mental Health Chat', members: 15600 },
        { name: 'psy_group', title: 'PSY Group', members: 23400 },
        { name: 'psychology_discussion', title: 'Psychology Discussion', members: 18900 }
    ],
    'крипта': [
        { name: 'crypto_chat', title: 'Crypto Chat', members: 34500 },
        { name: 'bitcoin_talk', title: 'Bitcoin Talk', members: 27800 },
        { name: 'crypto_group', title: 'Crypto Group', members: 45600 },
        { name: 'invest_chat', title: 'Invest Chat', members: 23400 },
        { name: 'trading_chat', title: 'Trading Chat', members: 16700 }
    ],
    'бизнес': [
        { name: 'business_chat', title: 'Business Chat', members: 23400 },
        { name: 'startup_talk', title: 'Startup Talk', members: 18900 },
        { name: 'entrepreneur_chat', title: 'Entrepreneur Chat', members: 15600 },
        { name: 'investor_group', title: 'Investor Group', members: 12300 },
        { name: 'money_chat', title: 'Money Chat', members: 9800 }
    ]
};

// ==================== ИНИЦИАЛИЗАЦИЯ ====================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCursor();
    loadSettings();
    updateStats();
});

// ==================== НАВИГАЦИЯ ====================
function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            
            // Убираем active у всех
            navBtns.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            
            // Добавляем active текущему
            btn.classList.add('active');
            document.getElementById(`${section}-section`).classList.add('active');
        });
    });
}

// ==================== КАСТОМНЫЙ КУРСОР ====================
function initCursor() {
    const cursor = document.querySelector('.cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 15 + 'px';
        cursor.style.top = e.clientY - 15 + 'px';
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '0.5';
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
}

// ==================== ПАРСИНГ ====================
async function startParsing(type) {
    switch(type) {
        case 'channels':
            await parseChannels();
            break;
        case 'chats':
            await parseChats();
            break;
        case 'messages':
            await parseMessages();
            break;
    }
}

async function parseChannels() {
    const keywords = document.getElementById('channels-keywords').value.split(',').map(k => k.trim());
    const limit = parseInt(document.getElementById('channels-limit').value);
    
    showProgress('channels');
    KYRON.data.channels = [];
    
    let total = 0;
    let found = 0;
    
    for (const keyword of keywords) {
        const channels = CHANNELS_DB[keyword.toLowerCase()] || [];
        const shuffled = [...channels].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, Math.min(limit, channels.length));
        
        for (const channel of selected) {
            // Имитация задержки парсинга
            await sleep(KYRON.settings.delay * 1000);
            
            KYRON.data.channels.push({
                channel: '@' + channel.name,
                title: channel.title,
                subscribers: channel.subscribers,
                comments: channel.comments ? 'Да' : 'Нет',
                keyword: keyword
            });
            
            found++;
            total++;
            
            const progress = Math.floor((total / (keywords.length * limit)) * 100);
            updateProgress('channels', progress, `Найдено ${found} каналов...`);
        }
    }
    
    // Сортируем по выбранному критерию
    sortResults('channels');
    
    // Показываем результаты
    displayChannelsResults();
    
    // Обновляем статистику
    updateStats();
    
    // Сохраняем в историю
    addToHistory('channels', keywords.join(', '), KYRON.data.channels.length);
    
    showNotification(`✅ Найдено ${KYRON.data.channels.length} каналов`, 'success');
    hideProgress('channels');
    
    // Активируем кнопку экспорта
    document.getElementById('export-channels').disabled = false;
    document.getElementById('clear-channels').disabled = false;
}

async function parseChats() {
    const keywords = document.getElementById('chats-keywords').value.split(',').map(k => k.trim());
    const limit = parseInt(document.getElementById('chats-limit').value);
    
    showProgress('chats');
    KYRON.data.chats = [];
    
    let total = 0;
    let found = 0;
    
    for (const keyword of keywords) {
        const chats = CHATS_DB[keyword.toLowerCase()] || [];
        const shuffled = [...chats].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, Math.min(limit, chats.length));
        
        for (const chat of selected) {
            await sleep(KYRON.settings.delay * 1000);
            
            KYRON.data.chats.push({
                chat: '@' + chat.name,
                title: chat.title,
                members: chat.members,
                keyword: keyword
            });
            
            found++;
            total++;
            
            const progress = Math.floor((total / (keywords.length * limit)) * 100);
            updateProgress('chats', progress, `Найдено ${found} чатов...`);
        }
    }
    
    displayChatsResults();
    updateStats();
    addToHistory('chats', keywords.join(', '), KYRON.data.chats.length);
    
    showNotification(`✅ Найдено ${KYRON.data.chats.length} чатов`, 'success');
    hideProgress('chats');
    
    document.getElementById('export-chats').disabled = false;
}

async function parseMessages() {
    const type = document.getElementById('messages-type').value;
    const keywords = document.getElementById('messages-keywords').value.split(',').map(k => k.trim());
    const sourceLimit = parseInt(document.getElementById('messages-source-limit').value);
    const perSource = parseInt(document.getElementById('messages-per-source').value);
    
    showProgress('messages');
    KYRON.data.messages = [];
    
    let sources = [];
    
    // Собираем источники
    for (const keyword of keywords) {
        if (type === 'posts') {
            const channels = CHANNELS_DB[keyword.toLowerCase()] || [];
            sources.push(...channels.slice(0, sourceLimit).map(c => ({
                name: c.name,
                type: 'channel'
            })));
        } else {
            const chats = CHATS_DB[keyword.toLowerCase()] || [];
            sources.push(...chats.slice(0, sourceLimit).map(c => ({
                name: c.name,
                type: 'chat'
            })));
        }
    }
    
    // Перемешиваем и ограничиваем
    sources = [...new Set(sources)].sort(() => 0.5 - Math.random()).slice(0, sourceLimit);
    
    let total = 0;
    let found = 0;
    
    // Темы для сообщений
    const messageTemplates = [
        "Важное объявление! Новые возможности в мире криптовалют...",
        "Как психология помогает в бизнесе? Узнайте в нашем новом посте",
        "5 советов по саморазвитию, которые изменят вашу жизнь",
        "Анализ рынка: что происходит с биткоином?",
        "Практики mindfulness для начинающих",
        "Секреты успешных людей: как достичь цели",
        "Новости из мира технологий",
        "Интервью с экспертом в области психологии",
        "Топ-10 книг по саморазвитию",
        "Как справиться с тревогой и стрессом"
    ];
    
    for (const source of sources) {
        for (let i = 0; i < perSource; i++) {
            await sleep(KYRON.settings.delay * 500);
            
            const message = {
                source: '@' + source.name,
                type: type === 'posts' ? '📺 Пост' : '💬 Сообщение',
                text: messageTemplates[Math.floor(Math.random() * messageTemplates.length)],
                views: Math.floor(Math.random() * 15000) + 500,
                date: new Date().toLocaleString()
            };
            
            KYRON.data.messages.push(message);
            found++;
        }
        
        total++;
        const progress = Math.floor((total / sources.length) * 100);
        updateProgress('messages', progress, `Обработано ${total}/${sources.length} источников, найдено ${found} сообщений...`);
    }
    
    displayMessagesResults();
    updateStats();
    addToHistory('messages', keywords.join(', '), KYRON.data.messages.length);
    
    showNotification(`✅ Найдено ${KYRON.data.messages.length} сообщений`, 'success');
    hideProgress('messages');
    
    document.getElementById('export-messages').disabled = false;
}

// ==================== ОТОБРАЖЕНИЕ РЕЗУЛЬТАТОВ ====================
function displayChannelsResults() {
    const tbody = document.getElementById('channels-table-body');
    tbody.innerHTML = '';
    
    KYRON.data.channels.forEach(ch => {
        const row = tbody.insertRow();
        row.insertCell().innerHTML = `<a href="https://t.me/${ch.channel.substring(1)}" target="_blank">${ch.channel}</a>`;
        row.insertCell().textContent = ch.title;
        row.insertCell().textContent = ch.subscribers.toLocaleString();
        row.insertCell().innerHTML = ch.comments === 'Да' ? 
            '<span style="color: #28a745;">✓ Да</span>' : 
            '<span style="color: #dc3545;">✗ Нет</span>';
        row.insertCell().textContent = ch.keyword;
    });
    
    document.getElementById('channels-count').textContent = KYRON.data.channels.length + ' каналов';
    document.getElementById('channels-results').style.display = 'block';
}

function displayChatsResults() {
    const tbody = document.getElementById('chats-table-body');
    tbody.innerHTML = '';
    
    KYRON.data.chats.forEach(ch => {
        const row = tbody.insertRow();
        row.insertCell().innerHTML = `<a href="https://t.me/${ch.chat.substring(1)}" target="_blank">${ch.chat}</a>`;
        row.insertCell().textContent = ch.title;
        row.insertCell().textContent = ch.members.toLocaleString();
        row.insertCell().textContent = ch.keyword;
    });
    
    document.getElementById('chats-count').textContent = KYRON.data.chats.length + ' чатов';
    document.getElementById('chats-results').style.display = 'block';
}

function displayMessagesResults() {
    const tbody = document.getElementById('messages-table-body');
    tbody.innerHTML = '';
    
    KYRON.data.messages.forEach(msg => {
        const row = tbody.insertRow();
        row.insertCell().innerHTML = `<a href="https://t.me/${msg.source.substring(1)}" target="_blank">${msg.source}</a>`;
        row.insertCell().textContent = msg.type;
        row.insertCell().textContent = msg.text;
        row.insertCell().textContent = msg.views.toLocaleString();
        row.insertCell().textContent = msg.date;
    });
    
    document.getElementById('messages-count').textContent = KYRON.data.messages.length + ' сообщений';
    document.getElementById('messages-results').style.display = 'block';
}

// ==================== СОРТИРОВКА ====================
function sortResults(type) {
    const sortBy = document.getElementById(`${type}-sort`)?.value;
    
    if (type === 'channels') {
        if (sortBy === 'subscribers_desc') {
            KYRON.data.channels.sort((a, b) => b.subscribers - a.subscribers);
        } else if (sortBy === 'subscribers_asc') {
            KYRON.data.channels.sort((a, b) => a.subscribers - b.subscribers);
        } else if (sortBy === 'name') {
            KYRON.data.channels.sort((a, b) => a.title.localeCompare(b.title));
        }
        
        displayChannelsResults();
    }
}

// ==================== ЭКСПОРТ ====================
function exportResults(type) {
    let data = [];
    let filename = `KYRON_${type}_${new Date().toISOString().slice(0,19).replace(/:/g, '-')}`;
    
    switch(type) {
        case 'channels':
            data = KYRON.data.channels;
            break;
        case 'chats':
            data = KYRON.data.chats;
            break;
        case 'messages':
            data = KYRON.data.messages;
            break;
    }
    
    if (data.length === 0) {
        showNotification('❌ Нет данных для экспорта', 'error');
        return;
    }
    
    // Конвертируем в CSV
    const headers = Object.keys(data[0]);
    const csv = [
        headers.join(','),
        ...data.map(row => headers.map(h => JSON.stringify(row[h] || '')).join(','))
    ].join('\n');
    
    // Скачиваем
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename + '.csv';
    link.click();
    
    showNotification(`✅ Данные экспортированы в ${filename}.csv`, 'success');
    
    // Сохраняем в историю
    addToHistory('export', type, data.length, filename);
}

function clearResults(type) {
    KYRON.data[type] = [];
    document.getElementById(`${type}-results`).style.display = 'none';
    document.getElementById(`export-${type}`).disabled = true;
    document.getElementById(`clear-${type}`).disabled = true;
    showNotification(`🗑️ Результаты очищены`, 'info');
}

// ==================== ПРОГРЕСС ====================
function showProgress(type) {
    document.getElementById(`${type}-progress`).style.display = 'block';
    updateProgress(type, 0, 'Начинаем парсинг...');
}

function updateProgress(type, percent, status) {
    document.getElementById(`${type}-progress-fill`).style.width = percent + '%';
    document.getElementById(`${type}-progress-text`).textContent = percent + '%';
    if (status) {
        document.getElementById(`${type}-status`).textContent = status;
    }
}

function hideProgress(type) {
    setTimeout(() => {
        document.getElementById(`${type}-progress`).style.display = 'none';
    }, 1000);
}

// ==================== СТАТИСТИКА ====================
function updateStats() {
    // Считаем общее количество
    let totalChannels = KYRON.data.channels.length;
    let totalChats = KYRON.data.chats.length;
    let totalMessages = KYRON.data.messages.length;
    
    // Считаем файлы в localStorage
    let files = Object.keys(localStorage).filter(k => k.startsWith('KYRON_')).length;
    
    document.getElementById('stat-channels').textContent = totalChannels;
    document.getElementById('stat-chats').textContent = totalChats;
    document.getElementById('stat-messages').textContent = totalMessages;
    document.getElementById('stat-files').textContent = files;
    
    // Обновляем историю
    displayHistory();
}

function addToHistory(type, keywords, count, filename = '') {
    const entry = {
        date: new Date().toLocaleString(),
        type: type,
        keywords: keywords,
        count: count,
        filename: filename || `KYRON_${type}_${Date.now()}.csv`
    };
    
    KYRON.history.unshift(entry);
    if (KYRON.history.length > 20) KYRON.history.pop();
    
    // Сохраняем в localStorage
    localStorage.setItem('KYRON_history', JSON.stringify(KYRON.history));
    
    displayHistory();
}

function displayHistory() {
    const tbody = document.getElementById('history-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    KYRON.history.slice(0, 10).forEach(entry => {
        const row = tbody.insertRow();
        row.insertCell().textContent = entry.date;
        row.insertCell().textContent = entry.type;
        row.insertCell().textContent = entry.keywords;
        row.insertCell().textContent = entry.count;
        row.insertCell().innerHTML = `<a href="#" onclick="downloadFile('${entry.filename}')">${entry.filename}</a>`;
    });
}

// ==================== НАСТРОЙКИ ====================
function loadSettings() {
    const saved = localStorage.getItem('KYRON_settings');
    if (saved) {
        KYRON.settings = JSON.parse(saved);
    }
    
    document.getElementById('setting-timeout').value = KYRON.settings.timeout;
    document.getElementById('setting-delay').value = KYRON.settings.delay;
    document.getElementById('setting-max-results').value = KYRON.settings.maxResults;
    document.getElementById('setting-autosave').checked = KYRON.settings.autosave;
    document.getElementById('setting-format').value = KYRON.settings.format;
    
    // Загружаем историю
    const history = localStorage.getItem('KYRON_history');
    if (history) {
        KYRON.history = JSON.parse(history);
        displayHistory();
    }
}

function saveSettings() {
    KYRON.settings = {
        timeout: parseFloat(document.getElementById('setting-timeout').value),
        delay: parseFloat(document.getElementById('setting-delay').value),
        maxResults: parseInt(document.getElementById('setting-max-results').value),
        autosave: document.getElementById('setting-autosave').checked,
        format: document.getElementById('setting-format').value
    };
    
    localStorage.setItem('KYRON_settings', JSON.stringify(KYRON.settings));
    showNotification('⚙️ Настройки сохранены', 'success');
}

function clearAllData() {
    if (confirm('Вы уверены? Это удалит все сохраненные данные!')) {
        localStorage.clear();
        KYRON.data = { channels: [], chats: [], messages: [] };
        KYRON.history = [];
        showNotification('🗑️ Все данные удалены', 'info');
        updateStats();
    }
}

// ==================== УВЕДОМЛЕНИЯ ====================
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification') || createNotification();
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.display = 'flex';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

function createNotification() {
    const div = document.createElement('div');
    div.id = 'notification';
    div.className = 'notification';
    document.body.appendChild(div);
    return div;
}

// ==================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ====================
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ==================== ЭКСПОРТ В РАЗНЫЕ ФОРМАТЫ ====================
function openExportModal() {
    document.getElementById('export-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('export-modal').style.display = 'none';
}

function exportAs(format) {
    // Логика экспорта в разные форматы
    closeModal();
    showNotification(`📥 Экспорт в ${format.toUpperCase()}...`, 'info');
}

// ==================== ЗАГРУЗКА ПРИ СТАРТЕ ====================
window.onclick = function(event) {
    const modal = document.getElementById('export-modal');
    if (event.target === modal) {
        closeModal();
    }
}