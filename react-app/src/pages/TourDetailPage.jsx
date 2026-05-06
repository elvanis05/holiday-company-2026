import { useParams, useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import PlaneFollower from '../components/features/PlaneFollower';
import Footer from '../components/layout/Footer';

export default function TourDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [tours] = useLocalStorage('stravena_tours', []);

    const tour = tours.find(t => t.id === parseInt(id));

    if (!tour) {
        return (
            <div className="container section" style={{ textAlign: 'center', paddingTop: '10rem' }}>
                <h2>Geçersiz Tur veya Tur Bulunamadı.</h2>
                <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '20px' }}>
                    Ana Sayfaya Dön
                </button>
            </div>
        );
    }

    return (
        <>
            <PlaneFollower />

            <div className="tour-hero" style={{ backgroundImage: `url('${tour.image}')` }}>
                <a onClick={() => navigate('/')} className="back-btn" style={{ cursor: 'pointer' }}>
                    <i className="fa-solid fa-arrow-left"></i> Geri Dön
                </a>
                <div className="container tour-hero-content">
                    <span className="tag" style={{ background: 'white', color: 'var(--text-dark)', padding: '8px 20px', borderRadius: '30px', fontWeight: 700 }}>
                        {tour.location}
                    </span>
                    <h1>{tour.title}</h1>
                    <div className="tour-meta-hero">
                        <span><i className="fa-regular fa-clock"></i> {tour.duration}</span>
                        <span><i className="fa-solid fa-star"></i> {tour.rating}</span>
                    </div>
                </div>
            </div>

            <div className="content-wrapper">
                <div className="detail-grid">
                    <div className="left-col">
                        <div className="desc-card">
                            <h2 className="section-title">
                                <i className="fa-solid fa-align-left"></i> Tur Hakkında
                            </h2>
                            <p className="desc-text">{tour.longDesc || tour.desc}</p>
                        </div>

                        {tour.videoUrl && (
                            <div className="video-wrapper">
                                <h3 style={{ color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <i className="fa-solid fa-play-circle"></i> Tanıtım Videosu
                                </h3>
                                <div className="video-container">
                                    <iframe src={tour.videoUrl} frameBorder="0" allowFullScreen></iframe>
                                </div>
                            </div>
                        )}

                        {tour.gallery && tour.gallery.length > 0 && (
                            <div className="gallery-wrapper">
                                <h2 className="section-title">
                                    <i className="fa-solid fa-images"></i> Tur Galerisi
                                </h2>
                                <div className="gallery-grid">
                                    {tour.gallery.map((img, idx) => (
                                        <div key={idx} className="gallery-item">
                                            <img src={img} alt="Galeri" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="right-col">
                        <div className="booking-card">
                            <span className="price-label">Kişi Başı Fiyat</span>
                            <div className="price-large">{tour.price}</div>

                            <ul className="feature-list">
                                {tour.features && tour.features.length > 0 ? (
                                    tour.features.map((f, idx) => (
                                        <li key={idx}>
                                            <div className="feature-icon"><i className="fa-solid fa-check"></i></div> {f}
                                        </li>
                                    ))
                                ) : (
                                    <>
                                        <li><div className="feature-icon"><i className="fa-solid fa-check"></i></div> Ücretsiz İptal</li>
                                        <li><div className="feature-icon"><i className="fa-solid fa-user-shield"></i></div> Profesyonel Rehber</li>
                                    </>
                                )}
                            </ul>

                            <hr style={{ margin: '2rem 0', border: 0, borderTop: '1px dashed #cbd5e1 ' }} />

                            <button className="btn btn-primary" style={{ width: '100%', textAlign: 'center', padding: '1rem', fontSize: '1.1rem', boxShadow: '0 10px 25px rgba(0, 105, 148, 0.4)' }}>
                                Rezervasyon Yap <i className="fa-solid fa-arrow-right" style={{ marginLeft: '10px' }}></i>
                            </button>
                            <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#94a3b8', marginTop: '1rem' }}>
                                {tour.footerText || 'Kredi kartına 6 taksit imkanı'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
