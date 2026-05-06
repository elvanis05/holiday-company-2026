// Get Users from LocalStorage
function getUsers() {
    return JSON.parse(localStorage.getItem('stravena_users')) || [];
}

// Fetch (Simulated) and Render Users
function fetchUsers() {
    const tableBody = document.getElementById('userTableBody');
    tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Kullanıcılar yükleniyor...</td></tr>';

    // Simulate delay for realism (optional)
    setTimeout(() => {
        const users = getUsers();
        renderUsers(users);
    }, 500);
}

// Render Users to Table
function renderUsers(users) {
    const tableBody = document.getElementById('userTableBody');
    tableBody.innerHTML = '';

    if (users.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Henüz kayıtlı kullanıcı bulunmamaktadır.</td></tr>';
        return;
    }

    users.forEach(user => {
        const row = document.createElement('tr');

        let statusClass = 'pending';
        if (user.status === 'Aktif') statusClass = 'confirmed';
        else if (user.status === 'Pasif') statusClass = 'cancelled';

        row.innerHTML = `
            <td><img src="${user.avatar}" alt="Avatar"></td>
            <td><strong>${user.name}</strong></td>
            <td>${user.email}</td>
            <td>${user.location}</td>
            <td>${user.phone || '-'}</td>
            <td><span class="status ${statusClass}">${user.status || 'Aktif'}</span></td>
        `;
        tableBody.appendChild(row);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', fetchUsers);
