import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    });

    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            login(formData.email, formData.password);
        } else {
            register(formData.name, formData.email, formData.password, formData.phone);
        }
        navigate('/');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="no-cursor-reset" style={{ background: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', cursor: 'auto' }}>
            <style>{`
                .no-cursor-reset, .no-cursor-reset *, .no-cursor-reset button, .no-cursor-reset input {
                    cursor: auto !important;
                }
            `}</style>
            <div className="auth-container">
                <div className="auth-header">
                    <a href="/" className="logo" style={{ display: 'block', marginBottom: '1rem' }}>
                        Stravena<span className="highlight">Travel</span>
                    </a>
                    <h2>{isLogin ? 'Giriş Yap' : 'Kayıt Ol'}</h2>
                    <p>{isLogin ? 'Hesabınıza giriş yaparak tatilinizi planlayın.' : 'Hemen üye olun ve fırsatları yakalayın.'}</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="form-group">
                            <label>Ad Soyad</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                        </div>
                    )}

                    <div className="form-group">
                        <label>E-posta</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>

                    {!isLogin && (
                        <div className="form-group">
                            <label>Telefon</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="0555 123 45 67"
                                maxLength="11"
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Şifre</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} required />
                    </div>

                    <button type="submit" className="btn btn-primary btn-full">
                        {isLogin ? 'Giriş Yap' : 'Kayıt Ol'}
                    </button>
                </form>

                <p className="toggle-link">
                    {isLogin ? 'Hesabınız yok mu? ' : 'Zaten hesabınız var mı? '}
                    <span onClick={() => setIsLogin(!isLogin)} style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 600 }}>
                        {isLogin ? 'Kayıt Ol' : 'Giriş Yap'}
                    </span>
                </p>
            </div>
        </div>
    );
}
