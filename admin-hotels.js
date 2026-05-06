// Initial Hotels Data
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
    },
    {
        id: 4,
        name: "Rixos Premium Bodrum",
        location: "Muğla, Bodrum",
        stars: 5,
        price: "₺22,000",
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        website: "https://www.rixos.com/tr/hotel-resort/rixos-premium-bodrum"
    }
];

// Get Hotels
function getHotels() {
    const hotels = localStorage.getItem('stravena_hotels');
    if (!hotels) {
        localStorage.setItem('stravena_hotels', JSON.stringify(initialHotels));
        return initialHotels;
    }
    return JSON.parse(hotels);
}

// Render Hotels
function renderHotels() {
    const grid = document.getElementById('hotelGrid');
    const hotels = getHotels();
    grid.innerHTML = '';

    hotels.forEach(hotel => {
        const starsHtml = '<i class="fa-solid fa-star"></i>'.repeat(hotel.stars);

        const card = document.createElement('div');
        card.className = 'hotel-card';
        card.innerHTML = `
            <img src="${hotel.image}" alt="${hotel.name}" class="hotel-img">
            <div class="hotel-body">
                <div class="hotel-stars">${starsHtml}</div>
                <h3 class="hotel-title">${hotel.name}</h3>
                <div class="hotel-location"><i class="fa-solid fa-location-dot"></i> ${hotel.location}</div>
                <div class="hotel-footer">
                    <span style="font-weight:700; color:var(--primary-color); font-size:1.1rem;">${hotel.price} <span style="font-size:0.8rem; font-weight:400; color:#94a3b8;">/ Gece</span></span>
                    <div>
                        <button class="action-btn" style="background:#e0f2fe; color:var(--primary-color);" onclick="editHotel(${hotel.id})"><i class="fa-solid fa-pen"></i></button>
                        <button class="action-btn" style="background:#fee2e2; color:#ef4444;" onclick="deleteHotel(${hotel.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Modal Logic
const modal = document.getElementById('hotelModal');
const form = document.getElementById('hotelForm');

window.openAddModal = function () {
    form.reset();
    document.getElementById('hotelId').value = '';
    document.getElementById('modalTitle').innerText = 'Yeni Otel Ekle';
    modal.style.display = 'flex';
}

window.closeModal = function () {
    modal.style.display = 'none';
}

window.onclick = function (event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Add/Edit Submit
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const idInput = document.getElementById('hotelId').value;
    const hotels = getHotels();

    const hotelData = {
        id: idInput ? parseInt(idInput) : Date.now(),
        name: document.getElementById('hotelName').value,
        location: document.getElementById('hotelLocation').value,
        stars: parseInt(document.getElementById('hotelStars').value),
        price: document.getElementById('hotelPrice').value,
        image: document.getElementById('hotelImage').value,
        website: document.getElementById('hotelWebsite').value,
    };

    if (idInput) {
        const index = hotels.findIndex(h => h.id == idInput);
        if (index > -1) hotels[index] = hotelData;
    } else {
        hotels.push(hotelData);
    }

    localStorage.setItem('stravena_hotels', JSON.stringify(hotels));
    closeModal();
    renderHotels();
});

// Edit Helper
window.editHotel = function (id) {
    const hotels = getHotels();
    const hotel = hotels.find(h => h.id === id);
    if (hotel) {
        document.getElementById('hotelId').value = hotel.id;
        document.getElementById('hotelName').value = hotel.name;
        document.getElementById('hotelLocation').value = hotel.location;
        document.getElementById('hotelStars').value = hotel.stars;
        document.getElementById('hotelPrice').value = hotel.price;
        document.getElementById('hotelImage').value = hotel.image;
        document.getElementById('hotelWebsite').value = hotel.website || '';


        document.getElementById('modalTitle').innerText = 'Oteli Düzenle';
        modal.style.display = 'flex';
    }
}

// Delete Helper
window.deleteHotel = function (id) {
    if (confirm('Silmek istediğinize emin misiniz?')) {
        let hotels = getHotels();
        hotels = hotels.filter(h => h.id !== id);
        localStorage.setItem('stravena_hotels', JSON.stringify(hotels));
        renderHotels();
    }
}

// Init
document.addEventListener('DOMContentLoaded', renderHotels);
