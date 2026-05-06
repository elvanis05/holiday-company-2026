export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <a href="/" className="logo">
                            <img src="/src/logo/logo.png" alt="Stravena Travel" className="logo-img" style={{ marginBottom: '1rem' }} />
                        </a>
                        <p>Modern seyahat anlayışıyla hayallerinizi gerçekleştiriyoruz. Güvenilir, kaliteli ve ekonomik tatil planları.</p>
                        <div className="social-links">
                            <a href="https://www.instagram.com/stravenatravel/" target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-instagram"></i>
                            </a>
                            <a href="https://www.facebook.com/people/Stravena-Travel/61577591776652/#" target="_blank" rel="noopener noreferrer">
                                <i className="fa-brands fa-facebook-f"></i>
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-twitter"></i></a>
                            <a href="#" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    <div className="footer-col">
                        <h4>Hızlı Linkler</h4>
                        <ul>
                            <li><a href="#">Hakkımızda</a></li>
                            <li><a href="#">Turlar</a></li>
                            <li><a href="#">Oteller</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">İletişim</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Destek</h4>
                        <ul>
                            <li><a href="#">Sıkça Sorulan Sorular</a></li>
                            <li><a href="#">Gizlilik Politikası</a></li>
                            <li><a href="#">Kullanım Şartları</a></li>
                            <li><a href="#">KVKK</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>İletişim</h4>
                        <ul className="contact-info">
                            <li><i className="fa-solid fa-phone"></i> +90 555 123 45 67</li>
                            <li><i className="fa-solid fa-envelope"></i> info@stravenatravel.com</li>
                            <li><i className="fa-solid fa-location-dot"></i> Amasya, Türkiye</li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 Stravena Travel. Tüm hakları saklıdır.</p>
                </div>
            </div>
        </footer>
    );
}
