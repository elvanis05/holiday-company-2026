// DOM Elementleri
const plane = document.getElementById('plane-follower');
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

// Fare takip değişkenleri
let mouseX = 0;
let mouseY = 0;
let planeX = 0;
let planeY = 0;
let angle = 0;

// Hareket sırasında fare koordinatlarını güncelle
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Uçak gizliyse göster (örn: ilk yükleme)
    if (plane.style.opacity === '0') {
        plane.style.opacity = '0.9';
    }
});

// Pencereden çıkıldığında uçağı gizle
document.addEventListener('mouseout', () => {
    plane.style.opacity = '0';
});

document.addEventListener('mouseover', () => {
    plane.style.opacity = '0.9';
});

// Pürüzsüz Takip ve Dönüş için Animasyon Döngüsü
function animatePlane() {
    // Pürüzsüz hareket (Lineer İnterpolasyon)
    // 0.1 hız/yumuşatma faktörüdür (daha düşük daha yavaş/yumuşak)
    const distX = mouseX - planeX;
    const distY = mouseY - planeY;

    planeX += distX * 0.1;
    planeY += distY * 0.1;

    // Dönüş açısını hesapla
    // Titremeyi önlemek için sadece belirgin hareket olduğunda açıyı güncelle
    if (Math.abs(distX) > 0.5 || Math.abs(distY) > 0.5) {
        // Açıyı radyan cinsinden hesapla
        const radians = Math.atan2(distY, distX);
        // Dereceye çevir ve 90 ekle çünkü ikon varsayılan olarak yukarı/sağa bakıyor olabilir
        // FontAwesome uçağı genellikle hafifçe yukarı veya sağa bakar.
        // Belirli ikon mantığına göre ayarlayacağız.
        // fa-plane genellikle çapraz yukarı-sağ bakar.
        // 0 derecenin sağ olduğunu varsayalım.
        angle = radians * (180 / Math.PI) + 45;
    }

    // Stilleri uygula
    plane.style.transform = `translate(${planeX}px, ${planeY}px) rotate(${angle}deg)`;

    // Sonraki kareyi iste
    requestAnimationFrame(animatePlane);
}

// Animasyonu başlat
animatePlane();

// İmleç İkon Değişimi (Uçak -> Otobüs)
const interactables = document.querySelectorAll('a, button, .card, .service-item, input');
const planeIcon = plane.querySelector('i');

interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        planeIcon.classList.remove('fa-plane');
        planeIcon.classList.add('fa-bus');
        // İsteğe bağlı: Otobüs için gerekirse dönüşü sıfırla veya belirli bir dönüş ayarla
        // Şimdilik takip mantığını aynı tutuyoruz
    });

    el.addEventListener('mouseleave', () => {
        planeIcon.classList.remove('fa-bus');
        planeIcon.classList.add('fa-plane');
    });
});


// Basit Mobil Menü Aç/Kapa
mobileToggle.addEventListener('click', () => {
    // Bu temel bir geçiştir, gerçek bir uygulamada bir sınıfı değiştirirdik
    // CSS'de görünürlüğü etkileyen.
    // Özel mobil menü CSS durumları yazmadığımız için,
    // şimdilik sadece uyarı verelim veya stil eklediysek görünümü değiştirelim.
    // Bu demo için basit tutalım.
    alert('Mobil menü yakında eklenecek!');
});

// Çapalar için Pürüzsüz Kaydırma
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Turları LocalStorage'dan Ana Sayfaya Getir
function renderToursMain() {
    const toursGrid = document.querySelector('#tours .grid-3');
    if (!toursGrid) return;

    const tours = JSON.parse(localStorage.getItem('stravena_tours')) || [
        {
            id: 1,
            title: "Roma - Floransa - Venedik",
            location: "İtalya",
            price: "€847",
            duration: "4 Gece",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            desc: "İtalya'nın büyüleyici şehirlerinde unutulmaz bir kültür turu.",
            dates: ["2024-06-15", "2024-07-20", "2024-09-10"] // Example Multi-dates
        },
        {
            id: 2,
            title: "Kapadokya Balon Turu",
            location: "Nevşehir",
            price: "₺5,500",
            duration: "3 Gece",
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            desc: "Peri bacalarının eşsiz manzarası eşliğinde rüya gibi bir tatil.",
            dates: ["2024-05-01", "2024-05-15", "2024-06-01"]
        },
        {
            id: 3,
            title: "Antalya Ultra Her Şey Dahil",
            location: "Antalya",
            price: "₺15,500",
            duration: "5 Gece",
            rating: 5.0,
            image: "https://images.unsplash.com/photo-1540541338287-417002060d05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            desc: "Deniz, kum ve güneşin tadını çıkarabileceğiniz lüks oteller.",
            dates: ["2024-07-01", "2024-08-01"]
        }
    ]; // Boşsa varsayılan

    // Eğer local storage boşsa, adminin de görmesi için varsayılanı kaydet
    if (!localStorage.getItem('stravena_tours')) {
        localStorage.setItem('stravena_tours', JSON.stringify(tours));
    }

    toursGrid.innerHTML = ''; // Sabit kodlanmışları temizle

    tours.forEach(tour => {
        const card = document.createElement('div');
        card.className = 'card';
        // Arama için veri özniteliklerini ekle
        card.setAttribute('data-title', tour.title.toLowerCase());
        card.setAttribute('data-location', tour.location.toLowerCase());
        // Handle migration: if 'dates' exists use it, else parse 'date' as array, else empty
        const dateList = tour.dates || (tour.date ? [tour.date] : []);
        card.setAttribute('data-dates', JSON.stringify(dateList)); // Store array as string

        card.onclick = () => window.location.href = `tour-detail.html?id=${tour.id}`;
        // card.style.cursor = 'pointer'; // Removed to enforce custom cursor

        card.innerHTML = `
            <div class="card-image">
                <img src="${tour.image}" alt="${tour.title}">
                <div class="price-tag">${tour.price}</div>
            </div>
            <div class="card-content">
                <div class="card-meta">
                    <span><i class="fa-regular fa-clock"></i> ${tour.duration}</span>
                    <span><i class="fa-solid fa-star"></i> ${tour.rating}</span>
                </div>
                <h3>${tour.title}</h3>
                <p>${tour.desc}</p>
                <a href="tour-detail.html?id=${tour.id}" class="btn btn-text">Detayları Gör <i class="fa-solid fa-arrow-right"></i></a>
            </div>
        `;
        toursGrid.appendChild(card);
    });

    // Yeni kartlar için hover dinleyicilerini tekrar bağla
    attachHoverEffects();
}

// Otelleri LocalStorage'dan Ana Sayfaya Getir
function renderHotelsMain() {
    const hotelGrid = document.querySelector('#hotel-grid-main');
    if (!hotelGrid) return;

    const initialHotels = [
        {
            id: 1,
            name: "Swissôtel The Bosphorus",
            location: "İstanbul, Beşiktaş",
            stars: 5,
            price: "₺12,500",
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            website: "https://www.swissotel.com/hotels/istanbul/"
        },
        {
            id: 2,
            name: "Maxx Royal Kemer Resort",
            location: "Antalya, Kemer",
            stars: 5,
            price: "₺28,000",
            image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            website: "https://www.maxxroyal.com/tr/Kemer-Resort"
        },
        {
            id: 3,
            name: "Museum Hotel Cappadocia",
            location: "Nevşehir, Uçhisar",
            stars: 4,
            price: "₺18,500",
            image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            website: "https://www.museumhotel.com.tr/"
        }
    ];

    const storedHotels = localStorage.getItem('stravena_hotels');
    let hotels = [];

    if (storedHotels) {
        hotels = JSON.parse(storedHotels);
    } else {
        hotels = initialHotels;
        localStorage.setItem('stravena_hotels', JSON.stringify(initialHotels));
    }

    hotelGrid.innerHTML = '';

    hotels.forEach(hotel => {
        const card = document.createElement('div');
        card.className = 'card';
        // Reuse card class for consistent styling

        card.innerHTML = `
            <div class="card-image">
                <img src="${hotel.image}" alt="${hotel.name}">
                <div class="price-tag">${hotel.price}</div>
            </div>
            <div class="card-content">
                <div class="card-meta">
                    <span><i class="fa-solid fa-location-dot"></i> ${hotel.location}</span>
                    <span><i class="fa-solid fa-star"></i> ${hotel.stars}</span>
                </div>
                <h3>${hotel.name}</h3>
                <p>Konforlu konaklama ve eşsiz deneyim.</p>
                <a href="${hotel.website || '#'}" target="_blank" class="btn btn-text">Rezervasyon Yap <i class="fa-solid fa-arrow-right"></i></a>
            </div>
        `;
        hotelGrid.appendChild(card);
    });

    attachHoverEffects();
}

// Search Functionality
const searchLocationInput = document.getElementById('searchLocation');
const searchDateInput = document.getElementById('searchDate');
const searchBtn = document.querySelector('.search-btn');

function performSearch() {
    const locQuery = searchLocationInput ? searchLocationInput.value.toLowerCase() : '';
    const dateQuery = searchDateInput ? searchDateInput.value : ''; // YYYY-MM-DD

    const cards = document.querySelectorAll('#tours .card');
    let hasResults = false;

    cards.forEach(card => {
        const title = card.getAttribute('data-title');
        const location = card.getAttribute('data-location');
        const datesStr = card.getAttribute('data-dates');
        const dates = datesStr ? JSON.parse(datesStr) : [];

        // Logic: 
        // 1. Location matches (or empty query)
        // 2. Date matches ANY of the tour dates (or empty query)

        const locMatch = !locQuery || title.includes(locQuery) || location.includes(locQuery);
        // Check if ANY date in the tour's list matches the query
        const dateMatch = !dateQuery || dates.includes(dateQuery);

        if (locMatch && dateMatch) {
            card.style.display = 'block';
            hasResults = true;
        } else {
            card.style.display = 'none';
        }
    });

    if (searchBtn) { // Scroll only if triggered by button click (optional check)
        document.querySelector('#tours').scrollIntoView({ behavior: 'smooth' });
    }
}

if (searchBtn) {
    searchBtn.addEventListener('click', performSearch);
}

// Olayları tekrar bağlamak için yardımcı
function attachHoverEffects() {
    const newInteractables = document.querySelectorAll('.card');
    const planeIcon = document.getElementById('plane-follower').querySelector('i');

    newInteractables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            planeIcon.classList.remove('fa-plane');
            planeIcon.classList.add('fa-bus');
        });
        el.addEventListener('mouseleave', () => {
            planeIcon.classList.remove('fa-bus');
            planeIcon.classList.add('fa-plane');
        });
    });
}


document.addEventListener('DOMContentLoaded', () => {
    renderToursMain();
    renderHotelsMain();
});
