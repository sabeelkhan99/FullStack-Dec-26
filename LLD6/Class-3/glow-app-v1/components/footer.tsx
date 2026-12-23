function Footer() {
    return (
        <footer id="contact" className="border-t border-stone-200 bg-white">
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">

                <p className="text-lg font-bold">
                    glow<span className="text-orange-500">.</span>
                </p>

                <p className="text-sm text-stone-500">
                    © {2026} glow. All rights reserved.
                </p>

                <p className="text-sm text-stone-500">
                    Made with ♥
                </p>

            </div>
        </footer>
    )
}

export default Footer