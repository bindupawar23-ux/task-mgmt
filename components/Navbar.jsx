"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();

    const [user, setUser] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const loadUser = () => {
            const storedUser = localStorage.getItem("user");

            if (storedUser) {
                try {
                    setUser(JSON.parse(storedUser));
                } catch (error) {
                    console.error("Invalid user data");
                    localStorage.removeItem("user");
                }
            } else {
                setUser(null);
            }
        };

        loadUser();

        window.addEventListener("storage", loadUser);

        return () => {
            window.removeEventListener("storage", loadUser);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        setMenuOpen(false);

        router.push("/");
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const isActive = (path) => {
        if (path === "/") {
            return pathname === "/";
        }

        return pathname.startsWith(path);
    };

    return (
        <header className="navbar-wrapper">
            <nav className="navbar">
                {/* Logo */}
                <Link
                    href="/"
                    className="navbar-logo"
                    onClick={closeMenu}
                >
                    <span className="logo-icon">✓</span>

                    <span>TaskFlow</span>
                </Link>

                {/* Desktop Navigation */}
                <div
                    className={`navbar-menu ${menuOpen ? "mobile-open" : ""
                        }`}
                >
                    <Link
                        href="/"
                        className={
                            isActive("/")
                                ? "nav-link active"
                                : "nav-link"
                        }
                        onClick={closeMenu}
                    >
                        Home
                    </Link>

                    {user && (
                        <>
                            <Link
                                href="/dashboard"
                                className={
                                    isActive("/dashboard")
                                        ? "nav-link active"
                                        : "nav-link"
                                }
                                onClick={closeMenu}
                            >
                                Dashboard
                            </Link>

                            <Link
                                href="/dashboard"
                                className="nav-link"
                                onClick={closeMenu}
                            >
                                My Tasks
                            </Link>

                            <Link
                                href="/dashboard?create=true"
                                className="nav-link"
                                onClick={closeMenu}
                            >
                                Create Task
                            </Link>
                        </>
                    )}

                    <Link
                        href="/about"
                        className={
                            isActive("/about")
                                ? "nav-link active"
                                : "nav-link"
                        }
                        onClick={closeMenu}
                    >
                        About
                    </Link>

                    {/* Mobile Auth */}
                    <div className="mobile-auth">
                        {user ? (
                            <>
                                <div className="mobile-user">
                                    <span className="user-avatar">
                                        {(
                                            user.name ||
                                            user.email ||
                                            "U"
                                        )
                                            .charAt(0)
                                            .toUpperCase()}
                                    </span>

                                    <span>
                                        {user.name ||
                                            user.email}
                                    </span>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="logout-button mobile-logout"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="mobile-login"
                                    onClick={closeMenu}
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/register"
                                    className="mobile-register"
                                    onClick={closeMenu}
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>

                {/* Desktop User Section */}
                <div className="navbar-user-section">
                    {user ? (
                        <>
                            <div className="user-profile">
                                <div className="user-avatar">
                                    {(
                                        user.name ||
                                        user.email ||
                                        "U"
                                    )
                                        .charAt(0)
                                        .toUpperCase()}
                                </div>

                                <div className="user-details">
                                    <span className="user-name">
                                        {user.name || "User"}
                                    </span>

                                    <span className="user-email">
                                        {user.email}
                                    </span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="logout-button"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="login-button"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                className="register-button"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    className="mobile-menu-button"
                    onClick={() =>
                        setMenuOpen(!menuOpen)
                    }
                    aria-label="Toggle navigation"
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </nav>
        </header>
    );
}