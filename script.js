// Initialize calendar
function initCalendar() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    
    document.getElementById('calendar-month-year').textContent = 
        `${monthNames[month]} ${year}`;
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    const calendarDates = document.getElementById('calendar-dates');
    calendarDates.innerHTML = '';
    
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = document.createElement('div');
        day.className = 'calendar-day empty';
        day.textContent = daysInPrevMonth - i;
        calendarDates.appendChild(day);
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day';
        day.textContent = i;
        if (i === today.getDate()) {
            day.classList.add('today');
        }
        calendarDates.appendChild(day);
    }
    
    const totalCells = calendarDates.children.length;
    const remainingCells = 42 - totalCells;
    for (let i = 1; i <= remainingCells; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day empty';
        day.textContent = i;
        calendarDates.appendChild(day);
    }
}

function initProjects() {
    const projects = [
        {
            name: 'Butter-n-Puzzle',
            description: 'Interactive bakery concept combining desserts with cryptography-inspired puzzles and personalized messages.'
        },
        {
            name: 'Portfolio Website',
            description: 'Retro Windows 95 aesthetic personal portfolio showcasing skills and projects.'
        },
        {
            name: 'Learning Hub',
            description: 'Currently exploring: UI/UX Design, E-commerce Solutions, Full-Stack Development'
        }
    ];
    
    const trackProjects = document.getElementById('track-projects');
    trackProjects.innerHTML = '';
    
    projects.forEach(project => {
        const item = document.createElement('div');
        item.className = 'story-item';
        item.innerHTML = `<strong>${project.name}</strong><br>${project.description}`;
        trackProjects.appendChild(item);
    });
}

const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

const fontSelect = document.getElementById('font-select');
fontSelect.addEventListener('change', (e) => {
    document.body.style.fontFamily = e.target.value;
    localStorage.setItem('font', e.target.value);
});

if (localStorage.getItem('font')) {
    document.body.style.fontFamily = localStorage.getItem('font');
    fontSelect.value = localStorage.getItem('font');
}

const bgColor = document.getElementById('bg-color');
const windowColor = document.getElementById('window-color');

bgColor.addEventListener('change', (e) => {
    document.documentElement.style.setProperty('--bg-pale-yellow', e.target.value);
    localStorage.setItem('bgColor', e.target.value);
});

windowColor.addEventListener('change', (e) => {
    document.documentElement.style.setProperty('--window-bg', e.target.value);
    localStorage.setItem('windowColor', e.target.value);
});

if (localStorage.getItem('bgColor')) {
    const savedBgColor = localStorage.getItem('bgColor');
    document.documentElement.style.setProperty('--bg-pale-yellow', savedBgColor);
    bgColor.value = savedBgColor;
}

if (localStorage.getItem('windowColor')) {
    const savedWindowColor = localStorage.getItem('windowColor');
    document.documentElement.style.setProperty('--window-bg', savedWindowColor);
    windowColor.value = savedWindowColor;
}

const resetBtn = document.getElementById('reset-colors');
resetBtn.addEventListener('click', () => {
    document.body.classList.remove('dark-mode');
    document.body.style.fontFamily = "'Roboto', sans-serif";
    document.documentElement.style.setProperty('--bg-pale-yellow', '#f5f0e8');
    document.documentElement.style.setProperty('--window-bg', '#c0c0c0');
    
    localStorage.clear();
    
    bgColor.value = '#f5f0e8';
    windowColor.value = '#c0c0c0';
    fontSelect.value = "'Roboto', sans-serif";
});

document.querySelectorAll('.os-btn-mini').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const window = btn.closest('.os-window');
        if (window) {
            window.style.display = 'none';
        }
    });
});

window.addEventListener('DOMContentLoaded', () => {
    initCalendar();
    initProjects();
});
