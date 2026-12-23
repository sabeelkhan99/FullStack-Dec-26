function Header() {
    return (
        <nav className="w-full border-b border-stone-200 bg-white">
            <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

                <a href="/" className="text-2xl font-bold tracking-tight">
                    glow<span className="text-orange-500">.</span>
                </a>

                <div className="hidden sm:flex items-center gap-8 text-sm font-medium text-stone-600">
                    <a href="/" className="hover:text-orange-500 transition-colors">
                        Home
                    </a>
                    <a href="/products" className="hover:text-orange-500 transition-colors">
                        Products
                    </a>
                    <a href="#contact" className="hover:text-orange-500 transition-colors">
                        Contact
                    </a>
                </div>

                <a
                    href="#explore"
                    className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-orange-500 transition-colors"
                >
                    Explore
                </a>

            </div>
        </nav>

    )
}

export default Header