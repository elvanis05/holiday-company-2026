import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function Hotels() {
    const [hotels, setHotels] = useLocalStorage('stravena_hotels', []);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentHotel, setCurrentHotel] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        stars: 5,
        price: '',
        image: '',
        website: ''
    });

    const handleAdd = () => {
        setCurrentHotel(null);
        setFormData({ name: '', location: '', stars: 5, price: '', image: '', website: '' });
        setIsModalOpen(true);
    };

    const handleEdit = (hotel) => {
        setCurrentHotel(hotel);
        setFormData(hotel);
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (confirm('Bu oteli silmek istediğinizden emin misiniz?')) {
            setHotels(hotels.filter(h => h.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentHotel) {
            // Edit
            setHotels(hotels.map(h => h.id === currentHotel.id ? { ...formData, id: h.id } : h));
        } else {
            // Add new
            const newHotel = { ...formData, id: Date.now() };
            setHotels([...hotels, newHotel]);
        }
        setIsModalOpen(false);
    };

    return (
        <>
            <header className="admin-header">
                <h2>Otel Yönetimi</h2>
                <button className="otel-add" onClick={handleAdd}>
                    <i className="fa-solid fa-plus-circle"></i> Yeni Otel Ekle
                </button>
            </header>

            <div className="hotel-grid">
                {hotels.map(hotel => (
                    <div key={hotel.id} className="hotel-card">
                        <img src={hotel.image} alt={hotel.name} className="hotel-img" />
                        <div className="hotel-body">
                            <h3 className="hotel-title">{hotel.name}</h3>
                            <div className="hotel-location">
                                <i className="fa-solid fa-location-dot"></i> {hotel.location}
                            </div>
                            <div className="hotel-stars">
                                {[...Array(parseInt(hotel.stars))].map((_, i) => (
                                    <i key={i} className="fa-solid fa-star"></i>
                                ))}
                            </div>
                            <div className="hotel-footer">
                                <strong>{hotel.price}</strong>
                                <div>
                                    <button onClick={() => handleEdit(hotel)} className="btn" style={{ marginRight: '0.5rem', fontSize: '0.9rem', padding: '0.4rem 0.8rem' }}>
                                        <i className="fa-solid fa-edit"></i>
                                    </button>
                                    <button onClick={() => handleDelete(hotel.id)} className="action-btn" style={{ fontSize: '0.9rem', padding: '0.4rem 0.8rem' }}>
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="modal" style={{ display: 'flex' }} onClick={() => setIsModalOpen(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3>{currentHotel ? 'Otel Düzenle' : 'Yeni Otel Ekle'}</h3>
                            <span style={{ fontSize: '1.5rem', cursor: 'pointer' }} onClick={() => setIsModalOpen(false)}>&times;</span>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Otel Adı</label>
                                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Lokasyon</label>
                                <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Yıldız (1-5)</label>
                                <select value={formData.stars} onChange={(e) => setFormData({ ...formData, stars: e.target.value })}>
                                    <option value="5">5 Yıldız</option>
                                    <option value="4">4 Yıldız</option>
                                    <option value="3">3 Yıldız</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Gecelik Fiyat</label>
                                <input type="text" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required placeholder="Örn: ₺3,500" />
                            </div>
                            <div className="form-group">
                                <label>Resim URL</label>
                                <input type="url" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Web Sitesi URL</label>
                                <input type="url" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} required placeholder="https://www.otel.com" />
                            </div>
                            <button type="submit" className="admin-btn" style={{ width: '100%' }}>Kaydet</button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
