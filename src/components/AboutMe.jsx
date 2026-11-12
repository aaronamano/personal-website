export default function AboutMe() {
    return (
        <div className="flex flex-col items-center justify-center">
            <div className="flex flex-col items-center justify-center w-full gap-y-10">
                <div>
                    <h1 className="text-4xl text-primary text-center font-light tracking-tight">hi i'm aaron 👋🏼</h1>
                    <p className="text-center text-secondary mt-2">cs @ umich dearborn</p>
                </div>
                <img
                    src="assets/profile/pfp.png"
                    alt="my profile picture"
                    className="w-48 h-48 object-cover rounded-2xl block mx-auto"
                />
                <div className="text-center">
                    <p className="text-secondary text-sm"><b>email:</b> amanoac [at] umich [dot] edu</p>
                    <nav aria-label="Social profiles" className="mt-3 flex items-center justify-center gap-3">
                        <a href="https://github.com/aaronamano" aria-label="Aaron on GitHub" title="GitHub" className="social-link">
                            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="currentColor">
                                <path d="M12 .297a12 12 0 0 0-3.793 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 0 1 6.006 0c2.291-1.552 3.297-1.23 3.297-1.23.654 1.652.243 2.873.119 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.625-5.479 5.922.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297Z" />
                            </svg>
                        </a>
                        <a href="https://linkedin.com/in/aaronamano" aria-label="Aaron on LinkedIn" title="LinkedIn" className="social-link">
                            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="currentColor">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                            </svg>
                        </a>
                        <a href="https://x.com/aaronamano" aria-label="Aaron on X (Twitter)" title="X (Twitter)" className="social-link">
                            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="currentColor">
                                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933ZM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644Z" />
                            </svg>
                        </a>
                    </nav>
                </div>
                <footer className="text-center text-tertiary text-sm italic max-w-md">
                    “The biggest mistake we make in our life is thinking we have time."<br />
                    — Kobe Bryant
                </footer>
            </div>
        </div>
    );
}
