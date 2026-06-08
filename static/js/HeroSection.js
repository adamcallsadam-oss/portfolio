const HeroSection = () => {
  const motion = window.Motion.motion;
  const { FadingVideo, BlurText, Navbar, ArrowUpRight, Play, ClockIcon, GlobeIcon } = window;

  const HERO_VIDEO =
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4';

  const fadeIn = (delay) => ({
    initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
    animate: { filter: 'blur(0px)', opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  });

  return (
    <section style={{ position: 'relative', minHeight: '100vh', background: '#000', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <FadingVideo
        src={HERO_VIDEO}
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: '120%', height: '120%' }}
      />

      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />

        {/* Hero content */}
        <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4">

          {/* Badge */}
          <motion.div
            {...fadeIn(0.4)}
            className="liquid-glass rounded-full flex items-center mb-8"
            style={{ padding: '6px 6px 6px 6px' }}
          >
            <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold font-body">
              New
            </span>
            <span className="text-sm text-white/90 font-body" style={{ paddingLeft: '10px', paddingRight: '12px' }}>
              Maiden Crewed Voyage to Mars Arrives 2026
            </span>
          </motion.div>

          {/* Headline */}
          <BlurText
            text="Venture Past Our Sky Across the Universe"
            className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-2xl tracking-[-4px] text-center"
          />

          {/* Subheading */}
          <motion.p
            {...fadeIn(0.8)}
            className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight text-center"
          >
            Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeIn(1.1)} className="flex items-center gap-6 mt-6">
            <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white flex items-center gap-2 font-body">
              Start Your Voyage
              <ArrowUpRight size={20} />
            </button>
            <button className="text-white flex items-center gap-2 text-sm font-body font-light">
              View Liftoff
              <Play size={16} />
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div {...fadeIn(1.3)} className="flex items-stretch gap-4 mt-8">
            <div className="liquid-glass p-5 rounded-[1.25rem] flex flex-col" style={{ width: 220 }}>
              <ClockIcon />
              <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                <div className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">34.5 Min</div>
                <div className="text-xs text-white font-body font-light mt-2">Average Videos Watch Time</div>
              </div>
            </div>
            <div className="liquid-glass p-5 rounded-[1.25rem] flex flex-col" style={{ width: 220 }}>
              <GlobeIcon />
              <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                <div className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">2.8B+</div>
                <div className="text-xs text-white font-body font-light mt-2">Users Across the Globe</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Partners */}
        <motion.div {...fadeIn(1.4)} className="flex flex-col items-center gap-4 pb-8">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body">
            Collaborating with top aerospace pioneers globally
          </div>
          <div className="flex items-center flex-wrap justify-center px-4" style={{ gap: '3rem' }}>
            {['Aeon', 'Vela', 'Apex', 'Orbit', 'Zeno'].map(name => (
              <span key={name} className="font-heading italic text-white text-2xl md:text-3xl tracking-tight">
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

window.HeroSection = HeroSection;
