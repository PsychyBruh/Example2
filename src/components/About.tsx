export default function About() {
  return (
    <section id="about" className="py-24 bg-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We are a team of passionate developers and designers dedicated to helping
            businesses succeed online. With over 5 years of experience, we've
            completed projects for clients across various industries.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-lg border border-gray-200 text-center">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-2xl font-bold">Expert Team</h3>
            <p className="text-gray-600">
              5+ years of combined experience in web development
            </p>
          </div>
          <div className="p-8 rounded-lg border border-gray-200 text-center">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-2xl font-bold">Creative Design</h3>
            <p className="text-gray-600">
              Innovative solutions tailored to your needs
            </p>
          </div>
          <div className="p-8 rounded-lg border border-gray-200 text-center">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold">Growth Focused</h3>
            <p className="text-gray-600">
              Dedicated to helping your business grow online
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}