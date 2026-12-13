export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-6">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive solutions tailored to your business needs
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-lg border border-gray-200 hover:border-primary transition-colors">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-3">Web Development</h3>
            <p className="text-gray-600">
              Custom web applications built with modern technologies
            </p>
          </div>
          <div className="p-8 rounded-lg border border-gray-200 hover:border-primary transition-colors">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-2xl font-bold mb-3">Mobile Apps</h3>
            <p className="text-gray-600">
              Native and cross-platform mobile application development
            </p>
          </div>
          <div className="p-8 rounded-lg border border-gray-200 hover:border-primary transition-colors">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold mb-3">Marketing</h3>
            <p className="text-gray-600">
              Digital marketing strategies to grow your audience
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}