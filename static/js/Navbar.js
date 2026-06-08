const Navbar = () => {
  const { ArrowUpRight } = window;

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 flex items-center justify-between">
      <div className="liquid-glass w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
        <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: 'white', fontSize: '1.25rem' }}>a</span>
      </div>

      <div className="hidden md:flex liquid-glass rounded-full px-1.5 py-1.5 items-center">
        {['Home', 'Voyages', 'Worlds', 'Innovation', 'Plan Launch'].map(item => (
          <a key={item} href="#"
            className="px-3 py-2 text-sm font-medium text-white/90 font-body whitespace-nowrap hover:text-white transition-colors">
            {item}
          </a>
        ))}
        <button className="bg-white text-black rounded-full px-4 py-2 text-sm font-medium font-body whitespace-nowrap flex items-center gap-1.5 ml-1">
          Claim a Spot
          <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="w-12 h-12 flex-shrink-0 invisible" />
    </nav>
  );
};

window.Navbar = Navbar;
