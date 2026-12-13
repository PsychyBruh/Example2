export default function Contact() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold text-primary mb-6">Contact Us</h2>
            <p className="text-muted mb-8">
              Have a project in mind? Let's talk! Fill out the form and we'll get back to you within 24 hours.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-muted mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded border"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-muted mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded border"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-muted mb-2">Message</label>
                <textarea
                  className="w-full px-4 py-3 rounded border h-24 resize-none"
                  placeholder="Your message..."
                ></textarea>
              </div>
              <button
                className="w-full bg-primary text-white px-8 py-3 rounded font-medium hover:bg-secondary transition-colors"
              >
                Send Message
              </button>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">Location</h3>
            <address className="text-muted space-y-4">
              <div className="flex items-start">
                <svg className="h-5 w-5 text-primary flex-sr-0 mt-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                </svg>
                <span>123 Business Ave, Suite 100</span>
              </div>
              <div className="flex items-start">
                <svg className="h-5 w-5 text-primary flex-sr-0 mt-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.12 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.06 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-start">
                <svg className="h-5 w-5 text-primary flex-sr-0 mt-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM4 18h16v2H4v-2zm0 4h16v2H4v-2zm0 4h16v2H4v-2z" />
                </svg>
                <span>info@fakebusiness.com</span>
              </div>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}