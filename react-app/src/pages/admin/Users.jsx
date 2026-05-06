export default function Users() {
    return (
        <>
            <header className="admin-header">
                <h2>Kullanıcı Yönetimi</h2>
                <div className="user-profile">
                    <span>Admin</span>
                    <div className="avatar"><i className="fa-solid fa-user"></i></div>
                </div>
            </header>

            <div className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3>Kayıtlı Kullanıcılar</h3>
                    <button className="action-btn" style={{ background: '#e0f2fe', color: 'var(--primary-color)' }}>
                        <i className="fa-solid fa-rotate"></i> Yenile
                    </button>
                </div>

                <div className="table-container">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Ad Soyad</th>
                                <th>E-posta</th>
                                <th>Durum</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Demo Kullanıcı</td>
                                <td>demo@stravenatravel.com</td>
                                <td><span className="status confirmed">Aktif</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
