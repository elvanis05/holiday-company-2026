import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage'

export default function Tours() {
    const [tours, setTours] = useLocalStorage('stravena_tours', []);

    return (
        <>
            <header className="admin-header">
                <h2>Tur Yönetimi</h2>
                <div className="user-profile">
                    <span>Admin</span>
                    <div className="avatar"><i className="fa-solid fa-user"></i></div>
                </div>
            </header>

            <div className="card" style={{ padding: '1.5rem' }}>
                <h3>Mevcut Turlar</h3>
                <p style={{ color: '#64748b', marginTop: '1rem' }}>
                    Tur listesi ve yönetim özellikleri yakında eklenecek...
                </p>
                <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#94a3b8' }}>
                    Toplam Tur: {tours.length}
                </p>
            </div>
        </>
    );
}
