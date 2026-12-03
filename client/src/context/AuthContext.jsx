import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

// Keeps who is logged in. user is null when nobody is, or { id, role } after a login.
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    );
}

// Any component can call const { user, setUser } = useAuth();
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === null) {
        throw new Error("useAuth must be used inside <AuthProvider>.");
    }
    return context;
}