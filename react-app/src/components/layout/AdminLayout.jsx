import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';

export default function AdminLayout() {
    return (
        <div className="admin-body" style={{ margin: 0, padding: 0, minHeight: '100vh' }}>
            <div className="admin-container">
                <AdminSidebar />
                <main className="main-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
