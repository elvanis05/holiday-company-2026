export default function Dashboard() {
    return (
        <>
            <header className="admin-header">
                <h2>Genel Bakış</h2>
                <div className="user-profile">
                    <span>Admin</span>
                    <div className="avatar"><i className="fa-solid fa-user"></i></div>
                </div>
            </header>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon"><i className="fa-solid fa-users"></i></div>
                    <div className="stat-info">
                        <h3>Toplam Kullanıcı</h3>
                        <p>1,245</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                        <i className="fa-solid fa-ticket"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Aktif Rezervasyon</h3>
                        <p>384</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>
                        <i className="fa-solid fa-sack-dollar"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Topİam Gelir</h3>
                        <p>₺125,400</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>
                        <i className="fa-solid fa-bell"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Yeni Bildirim</h3>
                        <p>12</p>
                    </div>
                </div>
            </div>

            {/* Recent Bookings Table */}
            <div className="recent-bookings">
                <h3>Son Rezervasyonlar</h3>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Müşteri</th>
                                <th>Hizmet</th>
                                <th>Tarih</th>
                                <th>Durum</th>
                                <th>Tutar</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#TRV-001</td>
                                <td>Ahmet Yılmaz</td>
                                <td>Roma Turu (4 Gece)</td>
                                <td>12 Haz 2026</td>
                                <td><span className="status confirmed">Onaylandı</span></td>
                                <td>€847</td>
                            </tr>
                            <tr>
                                <td>#TRV-002</td>
                                <td>Ayşe Demir</td>
                                <td>Antalya Resort</td>
                                <td>15 Haz 2026</td>
                                <td><span className="status pending">Bekliyor</span></td>
                                <td>₺15,500</td>
                            </tr>
                            <tr>
                                <td>#TRV-003</td>
                                <td>Mehmet Kaya</td>
                                <td>Kapadokya Turu</td>
                                <td>20 Haz 2026</td>
                                <td><span className="status confirmed">Onaylandı</span></td>
                                <td>₺5,500</td>
                            </tr>
                            <tr>
                                <td>#TRV-004</td>
                                <td>Zeynep Çelik</td>
                                <td>VIP Transfer</td>
                                <td>22 Haz 2026</td>
                                <td><span className="status cancelled">İptal</span></td>
                                <td>₺850</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
