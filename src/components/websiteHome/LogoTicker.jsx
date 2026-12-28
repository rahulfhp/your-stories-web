export default function LogoTicker() {
  // Use local SVG flags to avoid third-party image requests.
  const logos = [
    { key: "inc42", label: "inc42", countryCode: "IN" },
    { key: "dainik_bhasker", label: "dainik_bhasker", countryCode: "IN" },
    { key: "sakal", label: "sakal", countryCode: "IN" },
    { key: "dailyStar", label: "dailyStar", countryCode: "BD" },
    { key: "independent", label: "independent", countryCode: "GB" },
    { key: "dailyhunt", label: "dailyhunt", countryCode: "IN" },
    { key: "lifehack", label: "lifehack", countryCode: "US" },
    { key: "witty_spark", label: "witty_spark", countryCode: "IN" },
    { key: "tracxn", label: "tracxn", countryCode: "IN" },
    { key: "nerdschalk", label: "nerdschalk", countryCode: "IN" },
    { key: "techarival", label: "techarival", countryCode: "IN" },
    { key: "techConnecto", label: "techConnecto", countryCode: "IN" },
    { key: "techdator", label: "techdator", countryCode: "NL" },
    { key: "newsBytes", label: "newsBytes", countryCode: "IN" },
    { key: "tech_comuters", label: "tech_comuters", countryCode: "IN" },
    { key: "Elcome", label: "Elcome", countryCode: "EG" },
    { key: "android4all", label: "android4all", countryCode: "ES" },
    { key: "cosmo", label: "cosmo", countryCode: "DE" },
    { key: "h2s", label: "h2s", countryCode: "IN" },
    { key: "gt", label: "gt", countryCode: "US" },
    { key: "geochild", label: "geochild", countryCode: "IN" },
    { key: "rochamama", label: "rochamama", countryCode: "IN" },
    { key: "steemit", label: "steemit", countryCode: "US" },
    { key: "topbest", label: "topbest", countryCode: "US" },
  ];

  return (
    <section className="py-10 bg-slate-950 border-y border-slate-800 overflow-hidden">
      <style>{`
        @keyframes featured-media-scroll {
          to { transform: translateX(-50%); }
        }
        .featured-media-track {
          animation: featured-media-scroll 40s linear infinite;
          will-change: transform;
        }
        .featured-media:hover .featured-media-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .featured-media { overflow-x: auto; }
          .featured-media-track { animation: none; transform: none; will-change: auto; }
        }
      `}</style>
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <symbol id="flag-in" viewBox="0 0 30 20"><path fill="#f93" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 6.67h30V20H0z"/><path fill="#138808" d="M0 13.33h30V20H0z"/><circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth=".5"/><path stroke="#000080" strokeWidth=".18" d="M15 7.4v5.2M12.4 10h5.2m-4.24-1.84 3.68 3.68m0-3.68-3.68 3.68"/></symbol>
          <symbol id="flag-bd" viewBox="0 0 30 20"><path fill="#006a4e" d="M0 0h30v20H0z"/><circle cx="13.5" cy="10" r="6" fill="#f42a41"/></symbol>
          <symbol id="flag-gb" viewBox="0 0 30 20"><path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20"/><path stroke="#c8102e" strokeWidth="1.5" d="m0 0 30 20M30 0 0 20"/><path fill="#fff" d="M0 7h30v6H0zM12 0h6v20h-6z"/><path fill="#c8102e" d="M0 8.5h30v3H0zM13.5 0h3v20h-3z"/></symbol>
          <symbol id="flag-us" viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#b22234" d="M0 0h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30V7.7H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30V20H0z"/><path fill="#3c3b6e" d="M0 0h12v10.77H0z"/><path fill="#fff" d="M2 2h1v1H2zm3 0h1v1H5zm3 0h1v1H8zM2 5h1v1H2zm3 0h1v1H5zm3 0h1v1H8zM2 8h1v1H2zm3 0h1v1H5zm3 0h1v1H8z"/></symbol>
          <symbol id="flag-nl" viewBox="0 0 30 20"><path fill="#ae1c28" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 6.67h30V20H0z"/><path fill="#21468b" d="M0 13.33h30V20H0z"/></symbol>
          <symbol id="flag-eg" viewBox="0 0 30 20"><path fill="#ce1126" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 6.67h30v6.66H0z"/><path d="M0 13.33h30V20H0z"/><path fill="#c09300" d="M14 8h2l.5 3-1.5 1-1.5-1z"/></symbol>
          <symbol id="flag-es" viewBox="0 0 30 20"><path fill="#aa151b" d="M0 0h30v20H0z"/><path fill="#f1bf00" d="M0 5h30v10H0z"/><path fill="#aa151b" d="M9 8h3v5H9z"/><path fill="#fff" d="M9.5 9h2v2.5h-2z"/></symbol>
          <symbol id="flag-de" viewBox="0 0 30 20"><path d="M0 0h30v20H0z"/><path fill="#dd0000" d="M0 6.67h30V20H0z"/><path fill="#ffce00" d="M0 13.33h30V20H0z"/></symbol>
        </defs>
      </svg>
      <div className="container mx-auto px-4 mb-10 text-center">
        <p className="mx-auto max-w-fit text-sm font-bold rounded-full border border-slate-500 text-slate-500 py-2 px-4 uppercase tracking-widest">
          Featured In Global Media
        </p>
      </div>
      <div className="featured-media relative flex">
        <div className="featured-media-track flex w-max whitespace-nowrap">
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.key}-${index}`}
              className="mx-8 relative flex items-center justify-center opacity-80 hover:opacity-100 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-in-out"
            >
              <div className="relative p-4 border border-white rounded-xl">
                <img
                  src={`/yourhour-website-img/yourhour_${logo.label}.webp`}
                  alt={logo.label}
                  width={512}
                  height={512}
                  className="h-20 w-auto md:h-32 max-w-fit object-contain brightness-0 invert"
                  loading={index < 8 ? "eager" : "lazy"}
                />
              </div>
              <span className="absolute bottom-1 -right-4.5 shadow-sm rounded-full flex items-center justify-center p-1">
                <svg role="img" aria-label={`${logo.countryCode} flag`} viewBox="0 0 30 20" className="w-8 h-6 rounded-sm">
                  <use href={`#flag-${logo.countryCode.toLowerCase()}`} />
                </svg>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
