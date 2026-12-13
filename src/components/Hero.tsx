export default function Hero() {
  return (
    <section className="bg-primary py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Transform Your Business
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            We provide innovative solutions to help your business grow and succeed
            in the digital world.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="#services" className="bg-secondary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-opacity-90 transition-colors">
              Our Services
            </a>
            <a href="#about" className="bg-white text-primary px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-colors">
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}