export default function About() {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-primary mb-6">
              About Us
            </h2>
            <p className="text-muted text-lg mb-6">
              We're a team of passionate developers and designers dedicated to helping
              businesses succeed online. With over 10 years of experience, we've
              completed hundreds of projects for clients worldwide.
            </p>
            <ul className="space-y-3 text-muted">
              <li className="flex items-start">
                <svg className="h-5 w-5 text-primary flex-sr-0 mt-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <span>Experienced Team</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-primary flex-sr-0 mt-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <span>Client Success</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-primary flex-sr-0 mt-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <span>Innovation</span>
              </li>
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden bg-primary/10">
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop"
                alt="Team photo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}