# ProFood WebApp Dashboard

Веб-дашборд для отображения статистики питания из Telegram-бота ProFood.

## 🚀 Развертывание на GitHub Pages

Этот сайт готов к публикации на GitHub Pages с вашим доменом **profood9.ru**.

### Файлы проекта:
- `index.html` - главная страница дашборда
- `style.css` - стили оформления
- `app.js` - JavaScript логика
- `CNAME` - файл для привязки домена profood9.ru

## 📋 Пошаговая инструкция публикации

### Шаг 1: Установка Git (если не установлен)

Скачайте и установите Git с официального сайта:
https://git-scm.com/download/win

После установки перезапустите терминал.

### Шаг 2: Инициализация Git репозитория

Откройте терминал в папке `webapp_site` и выполните:

```bash
git init
git add .
git commit -m "Initial commit: ProFood Dashboard"
```

### Шаг 3: Создание репозитория на GitHub

1. Перейдите на https://github.com
2. Войдите в свой аккаунт
3. Нажмите кнопку **"New"** (создать новый репозиторий)
4. Укажите название: `profood-dashboard` (или любое другое)
5. **НЕ** ставьте галочку "Initialize this repository with a README"
6. Нажмите **"Create repository"**

### Шаг 4: Связывание локального репозитория с GitHub

GitHub покажет вам команды. Выполните их в терминале:

```bash
git remote add origin https://github.com/ВАШ_USERNAME/profood-dashboard.git
git branch -M main
git push -u origin main
```

**Замените `ВАШ_USERNAME`** на ваш логин GitHub!

### Шаг 5: Включение GitHub Pages

1. Перейдите в настройки репозитория: **Settings** → **Pages**
2. В разделе **Source** выберите:
   - Branch: `main`
   - Folder: `/ (root)`
3. Нажмите **Save**
4. GitHub автоматически опубликует сайт и покажет URL

### Шаг 6: Настройка DNS для домена profood9.ru

Перейдите в панель управления вашего регистратора домена (где вы купили profood9.ru) и добавьте следующие DNS записи:

**A-записи (для корневого домена):**
```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

**CNAME-запись (для www):**
```
www.profood9.ru → ВАШ_USERNAME.github.io
```

**Пример настройки:**
```
Тип    Имя    Значение
A      @      185.199.108.153
A      @      185.199.109.153
A      @      185.199.110.153
A      @      185.199.111.153
CNAME  www    ваш-username.github.io
```

### Шаг 7: Проверка HTTPS

1. Вернитесь в **Settings** → **Pages** на GitHub
2. Подождите 5-10 минут после настройки DNS
3. Поставьте галочку **"Enforce HTTPS"**
4. GitHub автоматически выпустит бесплатный SSL-сертификат от Let's Encrypt

### Шаг 8: Обновление URL в боте

После публикации обновите файл `config.py` в основном проекте бота:

```python
WEBAPP_URL = 'https://profood9.ru'
```

## ✅ Готово!

Ваш дашборд теперь доступен по адресу:
- https://profood9.ru
- https://www.profood9.ru

С бесплатным HTTPS-сертификатом от GitHub Pages!

## 🔄 Обновление сайта

Для обновления сайта после изменений:

```bash
git add .
git commit -m "Описание изменений"
git push
```

GitHub Pages автоматически обновит сайт в течение 1-2 минут.

## 📱 Интеграция с Telegram Bot

Кнопка "📊 Дашборд (WebApp)" в боте будет открывать этот сайт внутри Telegram с передачей данных пользователя через Telegram WebApp API.

## 🛠 Технологии

- HTML5
- CSS3 (Gradient Design)
- Vanilla JavaScript
- Telegram WebApp API
- GitHub Pages (Hosting + SSL)
