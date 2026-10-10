export function Contact() {
  return (
    <section
      id="contact"
      className="bg-gray-900 text-white py-20 px-8 md:px-24"
    >
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl md:text-4xl mb-12 tracking-wider"
          data-reveal="heading"
        >
          GET IN TOUCH
        </h2>

        <div
          className="grid md:grid-cols-2 gap-8 mb-12"
          data-reveal="up"
          data-reveal-delay="100"
        >
          <div>
            <h3 className="text-xl mb-4 text-gray-300">Contact Information</h3>
            <div className="space-y-3 text-gray-400">
              <p>Email: piyushgirisingh@gmail.com</p>
              <p>Phone: 214-470-6528</p>
              <p>Location: Arlington, TX</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl mb-4 text-gray-300">Social Links</h3>
            <div className="space-y-3">
              <a
                href="https://linkedin.com/in/piyushsingh469"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                LinkedIn →
              </a>
              <a
                href="https://github.com/piyushgirisingh"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                GitHub →
              </a>
            </div>
          </div>
        </div>

        <p className="text-gray-400 text-center">
          © {new Date().getFullYear()} Piyush Singh. All rights reserved.
        </p>
      </div>
    </section>
  );
}
