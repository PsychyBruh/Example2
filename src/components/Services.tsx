export default function Services() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Our Services</h2>
          <p className="text-muted max-w-2xl mx-auto">
            We provide comprehensive solutions tailored to your business needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg border hover:border-primary transition-colors">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-semibold mb-2">Web Development</h3>
            <p className="text-muted">
              Custom web applications built with modern technologies.
            </p>
          </div>
          <div className="p-6 rounded-lg border hover:border-primary transition-colors">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-2">Mobile Apps</h3>
            <p className="text-muted">
              Native and cross-platform mobile application development.
            </p>
          </div>
          <div className="p-6 rounded-lg border hover:border-primary transition-colors">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Marketing</h3>
            <p className="text-muted">
              Digital marketing strategies to grow your online presence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}