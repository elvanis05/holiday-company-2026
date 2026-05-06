// Kimlik Doğrulama Mantığı
const USERS_KEY = 'stravena_users';
const SESSION_KEY = 'stravena_current_user';

// Kullanıcıları Getir
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

// Kayıt Ol
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const phone = document.getElementById('regPhone').value;
        const password = document.getElementById('regPassword').value;

        const users = getUsers();

        if (users.find(u => u.email === email)) {
            alert('Bu e-posta adresi zaten kayıtlı!');
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            phone,
            password,
            location: 'Türkiye', // Default
            avatar: `https://ui-avatars.com/api/?name=${name}+&background=0284c7&color=fff`,
            status: 'Aktif',
            joinDate: new Date().toLocaleDateString()
        };

        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        // Otomatik Giriş
        localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));

        alert('Kayıt Başarılı! Ana sayfaya yönlendiriliyorsunuz.');
        window.location.href = 'index.html';
    });
}

// Giriş Yap
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem(SESSION_KEY, JSON.stringify(user));
            alert(`Hoşgeldin, ${user.name}!`);
            window.location.href = 'index.html';
        } else {
            alert('Hatalı e-posta veya şifre!');
        }
    });
}

// Oturum Kontrolü (Global)
function checkSession() {
    const user = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (user) {
        // Navigasyon Arayüzünü Güncelle
        const loginBtn = document.querySelector('.btn-outline'); // "Giriş Yap" butonunun btn-outline olduğunu varsayıyoruz
        const registerBtn = document.querySelector('.btn-primary'); // "Kayıt Ol"

        if (loginBtn && loginBtn.innerText.includes('Giriş')) {
            loginBtn.innerHTML = `<i class="fa-solid fa-user"></i> ${user.name}`;
            loginBtn.href = "#profile"; // Veya profil sayfasına link ver

            // Kayıt butonunu kaldır veya Çıkış olarak değiştir
            if (registerBtn && registerBtn.innerText.includes('Kayıt')) {
                registerBtn.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i> Çıkış';
                registerBtn.href = "#";
                registerBtn.onclick = (e) => {
                    e.preventDefault();
                    localStorage.removeItem(SESSION_KEY);
                    window.location.reload();
                };
            }
        }
    }
}

// Giriş sayfasında değilsek sayfa yüklendiğinde checkSession çalıştır
if (!window.location.pathname.includes('login.html')) {
    document.addEventListener('DOMContentLoaded', checkSession);
}
