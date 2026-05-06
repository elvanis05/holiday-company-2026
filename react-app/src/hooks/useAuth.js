import { useLocalStorage } from './useLocalStorage';

export function useAuth() {
    const [user, setUser] = useLocalStorage('user', null);

    const login = (email, password) => {
        // Simple auth for demo - in real app would call API
        const mockUser = { email, name: email.split('@')[0] };
        setUser(mockUser);
        return true;
    };

    const register = (name, email, password, phone) => {
        const newUser = { name, email, phone };
        setUser(newUser);
        return true;
    };

    const logout = () => {
        setUser(null);
    };

    return {
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user
    };
}
