export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
          <p className="text-lg">
            Get in touch with us today to discuss your project
          </p>
        </div>
        <div className="max-w-md mx-auto bg-white bg-opacity-90 p-8 rounded-lg">
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-primary resize-none"
                required
              /></textarea>
            </div>
            <button
              type="submit"
              className="bg-secondary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-opacity-90 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}