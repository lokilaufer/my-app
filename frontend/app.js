const API_URL = 'http://localhost:5000';

// Загрузка пользователей при загрузке страницы
document.addEventListener('DOMContentLoaded', loadUsers);

// Обработчик формы добавления
document.getElementById('userForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await addUser();
});

// Загрузка списка пользователей
async function loadUsers() {
    try {
        const response = await fetch(`${API_URL}/users`);
        const users = await response.json();
        renderUserTable(users);
    } catch (error) {
        showToast('Ошибка загрузки пользователей', 'danger');
    }
}

// Отрисовка таблицы
function renderUserTable(users) {
    const tbody = document.getElementById('userTableBody');

    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="text-center">Нет пользователей</td></tr>';
        return;
    }

    tbody.innerHTML = users.map(user => `
        <tr class="user-row" data-id="${user.id}">
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
        </tr>
    `).join('');

    // Добавляем обработчики клика на строки
    document.querySelectorAll('.user-row').forEach(row => {
        row.addEventListener('click', () => showUserDetails(row.dataset.id));
    });
}

// Показать детальную информацию о пользователе
async function showUserDetails(userId) {
    try {
        const response = await fetch(`${API_URL}/users/${userId}`);
        if (!response.ok) throw new Error('Пользователь не найден');

        const user = await response.json();
        document.getElementById('modalBody').innerHTML = `
            <p><strong>ID:</strong> ${user.id}</p>
            <p><strong>Имя:</strong> ${user.name}</p>
            <p><strong>Email:</strong> ${user.email}</p>
        `;

        const modal = new bootstrap.Modal(document.getElementById('userModal'));
        modal.show();
    } catch (error) {
        showToast(error.message, 'danger');
    }
}

// Добавление нового пользователя
async function addUser() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) {
        showToast('Заполните все поля', 'warning');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Ошибка при добавлении');
        }

        // Очищаем форму
        document.getElementById('userForm').reset();

        // Перезагружаем список пользователей
        await loadUsers();

        showToast('Пользователь успешно добавлен!', 'success');
    } catch (error) {
        showToast(error.message, 'danger');
    }
}

// Показ уведомлений
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    const toastId = 'toast-' + Date.now();

    const toastHtml = `
        <div id="${toastId}" class="toast align-items-center text-white bg-${type} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;

    toastContainer.insertAdjacentHTML('beforeend', toastHtml);

    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement, { delay: 3000 });
    toast.show();

    // Удаляем из DOM после скрытия
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}