const CapabilitiesSection = () => {
  const { FadingVideo, MaterialIcon } = window;

  const CAP_VIDEO =
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4';

  const cards = [
    {
      icon: 'image',
      tags: ['Natural Context', 'Photo Realism', 'Infinite Settings', 'Eco-Vibe'],
      title: 'AI Scenery',
      body: 'AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.',
    },
    {
      icon: 'movie',
      tags: ['Scale Fast', 'Visual Consistency', 'Time Saver', 'Ready to Post'],
      title: 'Batch Production',
      body: 'Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.',
    },
    {
      icon: 'lightbulb',
      tags: ['Ray Tracing', 'Physical Shadows', 'Studio Quality', 'Sunlight Sync'],
      title: 'Smart Lighting',
      body: 'Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.',
    },
  ];

  return (
    <section style={{ position: 'relative', minHeight: '100vh', background: '#000', overflow: 'hidden' }}>
      <FadingVideo
        src={CAP_VIDEO}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
        className="px-8 md:px-16 lg:px-20 pt-24 pb-10">

        {/* Header */}
        <div style={{ marginBottom: 'auto' }}>
          <p className="text-sm font-body text-white/80 mb-6">// Capabilities</p>
          <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]">
            Production<br />evolved
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {cards.map((card) => (
            <div key={card.title} className="liquid-glass rounded-[1.25rem] p-6 flex flex-col" style={{ minHeight: 360 }}>

              {/* Top row */}
              <div className="flex items-start justify-between gap-4">
                <div className="liquid-glass rounded-[0.75rem] flex items-center justify-center flex-shrink-0"
                  style={{ width: 44, height: 44 }}>
                  <MaterialIcon name={card.icon} />
                </div>
                <div className="flex flex-wrap justify-end gap-1.5" style={{ maxWidth: '70%' }}>
                  {card.tags.map(tag => (
                    <span key={tag}
                      className="liquid-glass rounded-full text-white/90 font-body whitespace-nowrap"
                      style={{ fontSize: 11, padding: '4px 12px' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex-1" />

              {/* Bottom */}
              <div className="mt-6">
                <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-white/90 font-body font-light leading-snug" style={{ maxWidth: '32ch' }}>
                  {card.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.CapabilitiesSection = CapabilitiesSection;
