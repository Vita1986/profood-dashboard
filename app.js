// ProFood Dashboard - JavaScript
// Получение данных из Telegram WebApp API

// Инициализация Telegram WebApp
let tg = window.Telegram?.WebApp;

// Демо-данные для тестирования (будут заменены на реальные из API)
const demoData = {
    profile: {
        name: "Иван Иванов",
        gender: "Мужской",
        height: 180,
        weight: 75,
        age: 30,
        activity: "Средняя"
    },
    daily: {
        calories: 1500,
        protein: 80,
        fats: 50,
        carbs: 180,
        magnesium: 250,
        potassium: 2000,
        calcium: 600,
        iron: 12,
        vitamin_c: 60,
        vitamin_d: 8
    },
    monthly: {
        calories: 45000,
        protein: 2400,
        fats: 1500,
        carbs: 5400
    },
    norms: {
        calories: 2000,
        protein: 100,
        fats: 70,
        carbs: 300,
        magnesium: 400,
        potassium: 3500,
        calcium: 1000,
        iron: 18,
        vitamin_c: 90,
        vitamin_d: 15
    }
};

// Функция для получения данных пользователя
async function loadUserData() {
    try {
        // Если запущено в Telegram WebApp
        if (tg) {
            tg.ready();
            const initData = tg.initDataUnsafe;
            
            if (initData.user) {
                // Здесь будет запрос к вашему API для получения реальных данных
                // const response = await fetch(`/api/user/${initData.user.id}`);
                // const data = await response.json();
                
                // Пока используем демо-данные
                updateDashboard(demoData);
            }
        } else {
            // Если открыто в браузере - показываем демо-данные
            updateDashboard(demoData);
        }
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        showError('Не удалось загрузить данные. Попробуйте позже.');
    }
}

// Обновление дашборда
function updateDashboard(data) {
    // Обновляем профиль
    updateProfile(data.profile);
    
    // Обновляем суточный прогресс
    updateDailyProgress(data.daily, data.norms);
    
    // Обновляем месячный прогресс
    updateMonthlyProgress(data.monthly);
    
    // Обновляем витамины
    updateVitamins(data.daily);
}

// Обновление профиля
function updateProfile(profile) {
    const profileInfo = document.getElementById('profile-info');
    profileInfo.innerHTML = `
        <p><strong>Имя:</strong> ${profile.name}</p>
        <p><strong>Пол:</strong> ${profile.gender}</p>
        <p><strong>Рост:</strong> ${profile.height} см</p>
        <p><strong>Вес:</strong> ${profile.weight} кг</p>
        <p><strong>Возраст:</strong> ${profile.age} лет</p>
        <p><strong>Активность:</strong> ${profile.activity}</p>
    `;
}

// Обновление суточного прогресса
function updateDailyProgress(daily, norms) {
    updateProgressBar('calories', daily.calories, norms.calories, 'ккал');
    updateProgressBar('protein', daily.protein, norms.protein, 'г');
    updateProgressBar('fats', daily.fats, norms.fats, 'г');
    updateProgressBar('carbs', daily.carbs, norms.carbs, 'г');
}

// Обновление прогресс-бара
function updateProgressBar(nutrient, current, norm, unit) {
    const percent = Math.min(Math.round((current / norm) * 100), 100);
    
    const progressBar = document.getElementById(`${nutrient}-progress`);
    const progressValue = document.getElementById(`${nutrient}-value`);
    
    if (progressBar && progressValue) {
        progressBar.style.width = `${percent}%`;
        progressValue.textContent = `${current} / ${norm} ${unit} (${percent}%)`;
    }
}

// Обновление месячного прогресса
function updateMonthlyProgress(monthly) {
    document.getElementById('monthly-calories').textContent = `${monthly.calories.toLocaleString()} ккал`;
    document.getElementById('monthly-protein').textContent = `${monthly.protein.toLocaleString()} г`;
    document.getElementById('monthly-fats').textContent = `${monthly.fats.toLocaleString()} г`;
    document.getElementById('monthly-carbs').textContent = `${monthly.carbs.toLocaleString()} г`;
}

// Обновление витаминов
function updateVitamins(daily) {
    document.getElementById('magnesium-value').textContent = `${daily.magnesium} мг`;
    document.getElementById('potassium-value').textContent = `${daily.potassium} мг`;
    document.getElementById('calcium-value').textContent = `${daily.calcium} мг`;
    document.getElementById('iron-value').textContent = `${daily.iron} мг`;
    document.getElementById('vitamin_c-value').textContent = `${daily.vitamin_c} мг`;
    document.getElementById('vitamin_d-value').textContent = `${daily.vitamin_d} мкг`;
}

// Показать ошибку
function showError(message) {
    const profileInfo = document.getElementById('profile-info');
    profileInfo.innerHTML = `<p style="color: red;">❌ ${message}</p>`;
}

// Загрузка данных при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    
    // Обновление данных каждые 30 секунд
    setInterval(loadUserData, 30000);
});

// Расширение Telegram WebApp на весь экран
if (tg) {
    tg.expand();
}
