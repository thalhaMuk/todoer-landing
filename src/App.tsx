import HeroSVG from './assets/hero.svg';

const FloatingStars = () => {
  return (
    <div className="fixed inset-0 pointer-events-none">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 1}px`,
            height: `${Math.random() * 3}px`,
            background: Math.random() > 0.5 ? '#00f7ff' : '#0066ff',
            animation: `float ${Math.random() * 3 + 2}s infinite`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute left-1/4 right-1/4 top-1/4 bottom-1/4 bg-gradient animate-pulse">
          <div className="w-full h-full bg-gradient-radial from-[#4D22D4]/30 via-[#0066FF]/20 to-transparent animate-gradient" />
        </div>
      </div>
      <FloatingStars />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="glass-container rounded-xl p-8 md:p-12 max-w-xl w-full text-center space-y-12">
          <div className="mx-auto flex items-center justify-center">
            <img src={HeroSVG} alt='mySvgImage' />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            The Future of Productivity is Here
          </h2>
          <div className="space-y-6">
            <p className="text-3xl md:text-4xl text-white/90 font-light cyber-glow-subtle">
              Powering Your Potential
            </p>
            <p className="text-lg md:text-xl text-white/60 font-light tracking-wider">
              AI-driven. Intelligently designed. <br />
              Elevate the way you work and create.
            </p>
            <p className="text-2xl md:text-2xl text-white/90 font-light cyber-glow-subtle">
              Arriving soon...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;