export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-background via-white to-card py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
          Transform Your Business
        </h1>
        <p className="text-lg md:text-xl text-muted mb-8 max-w-2xl mx-auto">
          We help businesses grow with innovative solutions and cutting-edge technology.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a href="#services" className="bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-secondary transition-colors">
            View Services
          </a>
          <a href="#contact" className="bg-white text-primary px-8 py-4 rounded-full font-medium border border-primary hover:bg-primary/5 transition-colors">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}