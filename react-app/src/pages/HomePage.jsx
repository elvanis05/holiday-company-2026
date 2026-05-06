import { useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PlaneFollower from '../components/features/PlaneFollower';

export default function HomePage() {
    const [tours] = useLocalStorage('stravena_tours', []);
    const [hotels] = useLocalStorage('stravena_hotels', []);

    return (
        <>
            <PlaneFollower />
            <Navbar />

            {/* Hero Section */}
            <header id="home" className="hero">
                <div className="hero-bg-overlay"></div>
                <div className="container hero-content">
                    <span className="hero-subtitle">Dünyayı Keşfetmeye Hazır Mısın?</span>
                    <h1>Hayalindeki Tatil <br />Bir Tık Ötede</h1>
                    <p>En uygun oteller, unutulmaz turlar ve konfor lu transferler Stravena Travel ayrıcalığıyla.</p>
                    <div className="search-box">
                        <div className="search-item">
                            <i className="fa-solid fa-location-dot"></i>
                            <input type="text" id="searchLocation" placeholder="Nereye gitmek istersin?" />
                        </div>
                        <div className="search-item">
                            <i className="fa-regular fa-calendar"></i>
                            <input type="text" id="searchDate" placeholder="Tarih Seçin" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => e.target.type = 'text'} />
                        </div>
                        <button className="btn btn-primary search-btn">Ara <i className="fa-solid fa-arrow-right"></i></button>
                    </div>
                </div>
            </header>

            {/* Popular Tours Section */}
            <section id="tours" className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="tag">Keşfet</span>
                        <h2>Popüler Turlar</h2>
                        <p>Sizin için seçtiğimiz en popüler rotalara göz atın.</p>
                    </div>
                    <div className="grid-3" id="tour-grid-main">
                        {/* Static demo tours */}
                        <div className="card">
                            <div className="card-image">
                                <img src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Venedik" />
                                <span className="badge">Popüler</span>
                                <div className="price-tag">€847</div>
                            </div>
                            <div className="card-content">
                                <div className="card-meta">
                                    <span><i className="fa-regular fa-clock"></i> 4 Gece</span>
                                    <span><i className="fa-solid fa-star"></i> 4.9</span>
                                </div>
                                <h3>Roma - Floransa - Venedik</h3>
                                <p>İtalya'nın büyüleyici şehirlerinde unutulmaz bir kültür turu.</p>
                                <a href="#" className="btn btn-text">Detayları Gör <i className="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-image">
                                <img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Kapadokya" />
                                <span className="badge">Fırsat</span>
                                <div className="price-tag">₺5,500</div>
                            </div>
                            <div className="card-content">
                                <div className="card-meta">
                                    <span><i className="fa-regular fa-clock"></i> 3 Gece</span>
                                    <span><i className="fa-solid fa-star"></i> 4.8</span>
                                </div>
                                <h3>Kapadokya Balon Turu</h3>
                                <p>Peri bacalarının eşsiz manzarası eşliğinde rüya gibi bir tatil.</p>
                                <a href="#" className="btn btn-text">Detayları Gör <i className="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-image">
                                <img src="https://media.istockphoto.com/id/1394926557/tr/foto%C4%9Fraf/harbor-in-antalya-old-town-or-kaleici-in-turkey.jpg?s=1024x1024&w=is&k=20&c=39A2KxQ1aGlSQShR2TAsWkJgQ6YFMANvUdKlX6Y18uw=" alt="Antalya" />
                                <div className="price-tag">İndirimli</div>
                            </div>
                            <div className="card-content">
                                <div className="card-meta">
                                    <span><i className="fa-regular fa-clock"></i> 5 Gece</span>
                                    <span><i className="fa-solid fa-star"></i> 5.0</span>
                                </div>
                                <h3>Antalya Ultra Her Şey Dahil</h3>
                                <p>Deniz, kum ve güneşin tadını çıkarabileceğiniz lüks oteller.</p>
                                <a href="#" className="btn btn-text">Detayları Gör <i className="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Hotels Section */}
            <section id="hotels" className="section bg-light">
                <div className="container">
                    <div className="section-header">
                        <span className="tag">Konaklama</span>
                        <h2>Popüler Oteller</h2>
                        <p>Konforlu ve lüks konaklama seçenekleri.</p>
                    </div>
                    <div className="grid-3 services-grid" id="hotel-grid-main">
                        {/* Hotels will be loaded via JS in original - keeping it simple for now */}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section bg-light">
                <div className="container">
                    <div className="section-header">
                        <span className="tag">Hizmetlerimiz</span>
                        <h2>Neden Stravena Travel?</h2>
                    </div>
                    <div className="grid-4 service-grid">
                        <div className="service-item">
                            <div className="icon-box"><i className="fa-solid fa-hotel"></i></div>
                            <h3>Seçkin Oteller</h3>
                            <p>Konforunuz için özenle seçilmiş en iyi oteller.</p>
                        </div>
                        <div className="service-item">
                            <div className="icon-box"><i className="fa-solid fa-plane-departure"></i></div>
                            <h3>Uçak Bileti</h3>
                            <p>Tüm havayollarında en uygun fiyatlı uçak biletleri.</p>
                        </div>
                        <div className="service-item">
                            <div className="icon-box"><i className="fa-solid fa-van-shuttle"></i></div>
                            <h3>VIP Transfer</h3>
                            <p>Havalimanından otelinize konforlu ve güvenli transfer.</p>
                        </div>
                        <div className="service-item">
                            <div className="icon-box"><i className="fa-solid fa-headset"></i></div>
                            <h3>7/24 Destek</h3>
                            <p>Tatiliniz boyunca her an yanınızdayız.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section id="contact" className="section newsletter-section">
                <div className="container">
                    <div className="newsletter-box">
                        <div className="newsletter-content">
                            <h2>Fırsatları Kaçırmayın!</h2>
                            <p>En özel tatil fırsatlarından ve indirimlerden haberdar olmak için bültenimize abone olun.</p>
                        </div>
                        <form className="newsletter-form">
                            <input type="email" placeholder="E-posta adresiniz" />
                            <button type="submit" className="btn btn-primary">Abone Ol</button>
                        </form>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
