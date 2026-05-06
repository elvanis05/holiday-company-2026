import { Link, useLocation } from 'react-router-dom';

export default function AdminSidebar() {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path || location.pathname.startsWith(path);
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <Link to="/" className="logo">
                    <img src="/src/logo/logo.png" alt="Stravena Admin" className="logo-img" />
                </Link>
            </div>
            <ul className="sidebar-menu">
                <li>
                    <Link to="/admin" className={isActive('/admin') && location.pathname === '/admin' ? 'active' : ''}>
                        <i className="fa-solid fa-gauge"></i> Dashboard
                    </Link>
                </li>
                <li>
                    <Link to="/admin/tours" className={isActive('/admin/tours') ? 'active' : ''}>
                        <i className="fa-solid fa-umbrella-beach"></i> Turlar
                    </Link>
                </li>
                <li>
                    <Link to="/admin/hotels" className={isActive('/admin/hotels') ? 'active' : ''}>
                        <i className="fa-solid fa-hotel"></i> Oteller
                    </Link>
                </li>
                <li>
                    <Link to="/admin/users" className={isActive('/admin/users') ? 'active' : ''}>
                        <i className="fa-solid fa-users"></i> Kullanıcılar
                    </Link>
                </li>
            </ul>
        </aside>
    );
}
