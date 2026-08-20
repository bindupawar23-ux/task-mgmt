"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";

export default function HomePage() {
    return (
        <>
            <Navbar />

            <main className="home-page">
                <section className="hero">
                    <div className="hero-content">
                        <span className="hero-badge">
                            ✨ Smart Task Management
                        </span>

                        <h1>
                            Organize Your Work.
                            <br />
                            <span>Get Things Done.</span>
                        </h1>

                        <p>
                            TaskFlow helps you create, organize,
                            track, and complete your tasks in one
                            simple workspace.
                        </p>

                        <div className="hero-buttons">
                            <Link
                                href="/register"
                                className="hero-button primary"
                            >
                                Get Started
                            </Link>

                            <Link
                                href="/login"
                                className="hero-button secondary"
                            >
                                Login
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="features">
                    <div className="feature-card">
                        <div className="feature-icon">
                            📋
                        </div>

                        <h3>Easy Task Management</h3>

                        <p>
                            Create, edit, delete and organize
                            your tasks easily.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            🔒
                        </div>

                        <h3>Private & Secure</h3>

                        <p>
                            Your tasks are private and accessible
                            only to your account.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            🌤️
                        </div>

                        <h3>Live Weather</h3>

                        <p>
                            View current weather information for
                            task locations.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            📎
                        </div>

                        <h3>File Attachments</h3>

                        <p>
                            Attach reference documents and images
                            directly to your tasks.
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
}