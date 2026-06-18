import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-[calc(100vh-72px)] min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 group">
        <Image
          src="/images/hero_tote.png"
          alt="Classic Tote Hero"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover transform scale-105 transition-transform duration-700 ease-out group-hover:scale-100"
        />
      </div>

      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 z-[1] bg-black/30" />

      {/* Heading & Subheading overlay */}
      <div className="relative z-10" style={{ width: '100%', maxWidth: '56rem', textAlign: 'center', padding: '0 1.5rem' }}>
        <h1
          className="font-playfair font-bold text-white"
          style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)', lineHeight: 1.1, letterSpacing: '0.04em', marginBottom: '1.25rem', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
        >
          The Perfect Tote for Every Occasion
        </h1>
        <p
          className="font-inter text-white/90"
          style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)', lineHeight: 1.6, maxWidth: '36rem', marginLeft: 'auto', marginRight: 'auto', textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}
        >
          Timeless designs crafted from premium materials. Built to last, styled to impress.
        </p>
      </div>
    </section>
  );
}
