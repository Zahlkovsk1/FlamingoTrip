"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 24);
        };

        onScroll();
        window.addEventListener("scroll", onScroll);

        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
                    ? "border-b border-white/10 bg-black/45 backdrop-blur-md"
                    : "bg-transparent"
                }`}
        >
            <div
                className={`container-site flex items-center justify-between text-white transition-all duration-300 ${scrolled ? "py-4" : "py-5 md:py-6"
                    }`}
            >
                <a href="#" className="text-xl font-medium tracking-[-0.02em] md:text-2xl">
                    Flamingo Travel
                </a>

                <nav className="hidden gap-8 text-sm md:flex">
                    <a href="#about" className="transition-opacity hover:opacity-70">
                        About
                    </a>
                    <a href="#destinations" className="transition-opacity hover:opacity-70">
                        Trips
                    </a>
                    <a href="#contact" className="transition-opacity hover:opacity-70">
                        Contact
                    </a>
                </nav>
            </div>
        </header>
    );
}