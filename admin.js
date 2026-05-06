// Turlar yönetici sayfasında olup olmadığımızı kontrol et
const tourForm = document.getElementById('addTourForm');
const tourTableBody = document.getElementById('tourTableBody');
let currentTourDates = []; // Global array to manage dates while editing

// Başlangıç Verisi (Boşsa doldur)
const initialTours = [
    {
        id: 1,
        title: "Roma - Floransa - Venedik",
        location: "İtalya",
        price: "€847",
        duration: "4 Gece",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "İtalya'nın büyüleyici şehirlerinde unutulmaz bir kültür turu."
    },
    {
        id: 2,
        title: "Kapadokya Balon Turu",
        location: "Nevşehir",
        price: "₺5,500",
        duration: "3 Gece",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Peri bacalarının eşsiz manzarası eşliğinde rüya gibi bir tatil."
    },
    {
        id: 3,
        title: "Antalya Ultra Her Şey Dahil",
        location: "Antalya",
        price: "₺15,500",
        duration: "5 Gece",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1540541338287-417002060d05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Deniz, kum ve güneşin tadını çıkarabileceğiniz lüks oteller."
    }
];

// Turları LocalStorage'dan yükle veya başlat
function getTours() {
    const tours = localStorage.getItem('stravena_tours');
    if (!tours) {
        localStorage.setItem('stravena_tours', JSON.stringify(initialTours));
        return initialTours;
    }
    return JSON.parse(tours);
}

// Turları Tabloda Göster
function renderTourTable() {
    if (!tourTableBody) return; // Tur sayfasında değil

    const tours = getTours();
    tourTableBody.innerHTML = '';

    tours.forEach(tour => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${tour.image}" alt="${tour.title}"></td>
            <td>
                <strong>${tour.title}</strong><br>
                <small>${tour.location}</small>
            </td>
            <td>${tour.price}</td>
            <td>
                <button class="action-btn" style="background:#e0f2fe; color:var(--primary-color); margin-right:5px;" onclick="editTour(${tour.id})"><i class="fa-solid fa-pen"></i> Düzenle</button>
                <button class="action-btn" onclick="deleteTour(${tour.id})"><i class="fa-solid fa-trash"></i> Sil</button>
            </td>
        `;
        tourTableBody.appendChild(row);
    });
}

// Tur Ekle veya Güncelle
if (tourForm) {
    tourForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const idInput = document.getElementById('tourId').value;
        const tours = getTours();

        const tourData = {
            id: idInput ? parseInt(idInput) : Date.now(),
            title: document.getElementById('tourTitle').value,
            location: document.getElementById('tourLocation').value,
            price: document.getElementById('tourPrice').value,
            duration: document.getElementById('tourDuration').value,
            // date: document.getElementById('tourDate').value, // Removed single date
            dates: currentTourDates, // Use array from global state
            rating: document.getElementById('tourRating').value,
            image: document.getElementById('tourImage').value,
            videoUrl: document.getElementById('tourVideo').value,
            gallery: document.getElementById('tourGallery').value.split(',').map(s => s.trim()).filter(s => s),
            features: document.getElementById('tourFeatures').value.split(',').map(s => s.trim()).filter(s => s),
            footerText: document.getElementById('tourFooter').value,
            desc: document.getElementById('tourDesc').value,
            longDesc: document.getElementById('tourLongDesc').value
        };

        if (idInput) {
            // Güncelle
            const index = tours.findIndex(t => t.id == idInput);
            if (index > -1) {
                tours[index] = tourData;
                alert('Tur güncellendi!');
            }
        } else {
            // Yeni Oluştur
            tours.push(tourData);
            alert('Tur başarıyla eklendi!');
        }

        localStorage.setItem('stravena_tours', JSON.stringify(tours));
        cancelEdit(); // Formu sıfırla
        renderTourTable();
    });
}

// Tur Düzenleme Fonksiyonu
window.editTour = function (id) {
    const tours = getTours();
    const tour = tours.find(t => t.id === id);
    if (tour) {
        document.getElementById('tourId').value = tour.id;
        document.getElementById('tourTitle').value = tour.title;
        document.getElementById('tourLocation').value = tour.location;
        document.getElementById('tourPrice').value = tour.price;
        document.getElementById('tourDuration').value = tour.duration;
        // document.getElementById('tourDate').value = tour.date || '';

        // Populate dates
        currentTourDates = tour.dates || (tour.date ? [tour.date] : []);
        renderDateList();
        document.getElementById('tourRating').value = tour.rating;
        document.getElementById('tourImage').value = tour.image;
        document.getElementById('tourVideo').value = tour.videoUrl || '';
        document.getElementById('tourGallery').value = tour.gallery ? tour.gallery.join(', ') : '';
        document.getElementById('tourFeatures').value = tour.features ? tour.features.join(', ') : '';
        document.getElementById('tourFooter').value = tour.footerText || '';
        document.getElementById('tourDesc').value = tour.desc;
        document.getElementById('tourLongDesc').value = tour.longDesc || '';

        document.getElementById('formTitle').innerText = 'Turu Düzenle';
        document.getElementById('submitBtn').innerText = 'Güncelle';
        document.getElementById('cancelEditBtn').style.display = 'inline-block';
        window.scrollTo(0, 0);
    }
}

// Düzenlemeyi İptal Et
window.cancelEdit = function () {
    tourForm.reset();
    currentTourDates = []; // Reset dates
    renderDateList();
    document.getElementById('tourId').value = '';
    document.getElementById('formTitle').innerText = 'Yeni Tur Ekle';
    document.getElementById('submitBtn').innerText = 'Turu Kaydet';
    document.getElementById('cancelEditBtn').style.display = 'none';
}

// Turu Sil
// Turu Sil
window.deleteTour = function (id) {
    if (confirm('Bu turu silmek istediğinize emin misiniz?')) {
        let tours = getTours();
        tours = tours.filter(t => t.id !== id);
        localStorage.setItem('stravena_tours', JSON.stringify(tours));
        renderTourTable();
    }
};

// --- Date Management Logic ---
window.addDateToTour = function () {
    const datePicker = document.getElementById('datePicker');
    const dateValue = datePicker.value;
    if (dateValue && !currentTourDates.includes(dateValue)) {
        currentTourDates.push(dateValue);
        currentTourDates.sort(); // Keep sorted
        renderDateList();
        datePicker.value = ''; // Reset picker
    }
}

window.removeDateFromTour = function (date) {
    currentTourDates = currentTourDates.filter(d => d !== date);
    renderDateList();
}

function renderDateList() {
    const list = document.getElementById('dateList');
    const jsonInput = document.getElementById('tourDatesJson');
    list.innerHTML = '';

    currentTourDates.forEach(date => {
        const tag = document.createElement('span');
        tag.className = 'date-tag';
        tag.innerHTML = `${date} <i class="fa-solid fa-times-circle" onclick="removeDateFromTour('${date}')"></i>`;
        list.appendChild(tag);
    });

    jsonInput.value = JSON.stringify(currentTourDates);
}


// Başlat
document.addEventListener('DOMContentLoaded', renderTourTable);
