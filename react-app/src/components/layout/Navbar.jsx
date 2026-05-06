import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">
                    <img src="/src/logo/logo.png" alt="Stravena Travel" className="logo-img" />
                </Link>
                <ul className="nav-links">
                    <li><Link to="/">Ana Sayfa</Link></li>
                    <li><a href="#tours">Turlar</a></li>
                    <li><a href="#hotels">Oteller</a></li>
                    <li><a href="#contact">İletişim</a></li>
                </ul>
                <div className="nav-buttons">
                    <Link to="/login" className="btn btn-outline">Giriş Yap</Link>
                    <Link to="/login" className="btn btn-primary">Kayıt Ol</Link>
                </div>
                <div className="mobile-toggle">
                    <i className="fa-solid fa-bars"></i>
                </div>
            </div>
        </nav>
    );
}
