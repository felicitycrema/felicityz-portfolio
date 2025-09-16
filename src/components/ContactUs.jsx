import React from "react";

const ContactUs = () => {
  return (
    <section className="py-8 px-4 bg-white flex flex-col items-center justify-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-0 text-gray-800">
        Send me a message
      </h2>
      <form className="w-full max-w-lg bg-gray-50 rounded-lg shadow-md p-8 space-y-6">
        <div>       
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            required
          />
        </div>
        <div>
         <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email address"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            required
          />
        </div>
        <div>
         <input
            type="text"
            id="subject"
            name="subject"
            placeholder="Subject"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            required
          />
        </div>
        <div>
         <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Tell me about your project or inquiry..."
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          //   className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded transition-colors"
          className="bg-black border border-white rounded-full px-8 py-3 text-white font-semibold hover:bg-white hover:text-[#232323] transition-colors cursor-pointer"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default ContactUs;
