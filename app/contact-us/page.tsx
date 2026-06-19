"use client";

export default function ContactUs() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
  };

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-orange-500">
            Contact Us
          </h1>

          <p className="mt-4 text-lg text-black">
            We'd love to hear from you. Get in touch with our team.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Details */}
          <div className="bg-white p-8 rounded-xl border-2 border-orange-500 shadow-md">
            <h2 className="text-3xl text-orange-500 font-semibold mb-6">
              Get In Touch
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg">📍 Address</h3>
                <p className="text-gray-600 mt-2">
                  Noida, Gautam Buddha Nagar,
                  <br />
                  Uttar Pradesh, India
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">📧 Email</h3>
                <p className="text-gray-600 mt-2">
                  info@senthingsindia.in
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">📞 Phone</h3>
                <p className="text-gray-600 mt-2">
                  +91 81789 99858
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">🕒 Working Hours</h3>
                <p className="text-gray-600 mt-2">
                  Monday - Saturday
                  <br />
                  10:00 AM - 7:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl border-2 border-orange-500 shadow-md">
            <h2 className="text-3xl text-orange-500 font-semibold mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="mb-4">
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="mb-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="mb-4">
                <textarea
                  rows={5}
                  placeholder="Your Message"
                  required
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Google Map Section */}
        <div className="mt-16">
          <div className="bg-white border-2 border-orange-500 p-4 rounded-xl shadow-md">
            <iframe
              src="https://maps.google.com/maps?q=Noida&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[400px] rounded-lg"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </main>
  );
}