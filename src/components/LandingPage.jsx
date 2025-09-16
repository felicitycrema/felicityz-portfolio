import React, { useState } from "react";

const LandingPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Scroll handler to Features section
  const scrollToFeatures = () => {
    const featuresSection = document.getElementById("features");
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-black text-white font-sans">
      {/* Hero Section */}
      <header className="bg-electric-blue w-full px-6 py-4 flex justify-center md:justify-start items-center">
        <img
          src="/assets/image.png"
          alt="NeoPush Logo"
          className="h-32 md:h-24"
        />
      </header>

      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-b from-black via-zinc-900 to-black">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-electric-blue">
          NeoPush: The Future of Fast Growth
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mb-8">
          Smart campaigns. Lightning-speed execution. SEO, affiliates, dev tools
          — all powered by urgency.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="bg-electric-blue text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
            onClick={() => alert("Get Started Free clicked!")}
          >
            🚀 Get Started Free
          </button>
          <button
            className="border border-electric-blue text-electric-blue px-6 py-3 rounded-full font-semibold hover:bg-electric-blue hover:text-black transition"
            onClick={() => {
              scrollToFeatures();
              setIsModalOpen(true);
            }}
          >
            👀 See How It Works
          </button>
        </div>
        <div className="mt-16">
          <img
            src="/assets/dashboard-animation.gif"
            // src="/assets/image.png"
            alt="NeoPush Dashboard"
            className="w-full max-w-4xl rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-20 px-6 max-w-6xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          Built for Speed &amp; Scale
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {[
            [
              "Dev-Ready Tools",
              "Integrate with your systems, APIs, or apps effortlessly.",
            ],
            [
              "SEO Power Engine",
              "Real-time keyword triggers and search signal boosts.",
            ],
            [
              "Smart Automations",
              "AI-driven push sequences, pop-ups, and traffic direction.",
            ],
            [
              "Affiliate Force",
              "Launch urgency-fueled campaigns with tracking built in.",
            ],
            [
              "Campaign Surge Mode",
              "Timers, scarcity, and flash marketing tools.",
            ],
          ].map(([title, desc]) => (
            <div key={title} className="bg-zinc-900 p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold mb-2 text-electric-blue">
                {title}
              </h3>
              <p className="text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Case Section */}
      <section className="py-20 px-6 bg-zinc-950">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Who is NeoPush For?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            ["Web Developers", "Turn features into funnels"],
            ["App Creators", "Onboard faster with urgency flows"],
            ["Affiliate Marketers", "Push campaigns, track clicks, win fast"],
            ["SEO Pros", "Optimize urgency, increase conversions"],
            [
              "System Builders",
              "Plug into growth without reinventing your stack",
            ],
            [
              "Smart Data Capturing",
              "Capture key intent signals: clicks, heatmaps, drop-offs, and scroll depth — all without affecting page speed.",
            ],
          ].map(([title, desc]) => (
            <div key={title} className="bg-zinc-900 p-6 rounded-xl text-left">
              <h3 className="text-xl font-semibold text-electric-blue mb-2">
                {title}
              </h3>
              <p className="text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          What Users Are Saying
        </h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center">
          {[1, 2, 3].map((id) => (
            <div
              key={id}
              className="bg-zinc-900 p-6 rounded-xl max-w-xs mx-auto shadow-md"
            >
              <div className="text-yellow-400 text-xl mb-2">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-300 mb-4">
                “NeoPush helped us 4x our click-throughs in just one week.”
              </p>
              <img
                src={`/assets/user${id}.png`}
                alt={`User ${id}`}
                className="w-12 h-12 rounded-full mx-auto"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 bg-zinc-950 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Pricing Plans</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            ["Starter", "Freelancers", "Limited pushes, basic triggers"],
            ["Pro", "Teams & Marketers", "Unlimited campaigns, analytics"],
            [
              "Enterprise",
              "Agencies/Platforms",
              "Full API, white-label, support",
            ],
          ].map(([plan, forWhom, features]) => (
            <div
              key={plan}
              className="bg-zinc-900 p-6 rounded-xl border border-electric-blue"
            >
              <h3 className="text-2xl font-semibold mb-2 text-electric-blue">
                {plan}
              </h3>
              <p className="text-gray-400 mb-1 italic">Ideal for {forWhom}</p>
              <p className="text-gray-300">{features}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Footer */}
      <footer className="py-16 px-6 text-center bg-black border-t border-zinc-800">
        <h2 className="text-3xl font-bold mb-4">Push Now. Grow Smarter.</h2>
        <button className="bg-electric-blue text-black px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition">
          Start Free – no credit card
        </button>
      </footer>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
            className="bg-white rounded-lg max-w-lg w-full p-8 text-black shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-4">How NeoPush Works</h3>
            <p className="mb-6">
              NeoPush lets you create smart, urgency-driven marketing funnels
              that integrate seamlessly with your apps and websites. Easily set
              up automated campaigns that increase conversions with real-time
              data.
            </p>
            {/* Optional: add demo video or images here */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="bg-electric-blue text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Dev-Ready Tools Section with Code */}
      <section className="py-20 px-6 bg-zinc-950 border-t border-zinc-800">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Dev-Ready Tools
        </h2>
        <p className="text-center max-w-3xl mx-auto text-gray-400 mb-12">
          Integrate NeoPush with your apps, APIs, and marketing tools in minutes
          — with developer-first tools and clear documentation.
        </p>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          <div className="bg-zinc-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-electric-blue mb-2">
              REST & GraphQL APIs
            </h3>
            <p className="text-gray-400 mb-4">
              Query or send data through clean, versioned APIs — REST or
              GraphQL.
            </p>
            <pre className="bg-black text-sm text-green-400 p-4 rounded-lg overflow-x-auto">
              {`GET /api/v1/insights?campaignId=12345
Authorization: Bearer YOUR_API_KEY

{
  "clicks": 92,
  "conversions": 31
}`}
            </pre>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-electric-blue mb-2">
              Drop-in JavaScript SDK
            </h3>
            <p className="text-gray-400 mb-4">
              Load the SDK and start tracking user behavior instantly.
            </p>
            <pre className="bg-black text-sm text-blue-400 p-4 rounded-lg overflow-x-auto">
              {`<script src="https://cdn.neopush.io/sdk.js"></script>
<script>
  NeoPush.init('YOUR_SITE_ID');
  NeoPush.track('signup_start');
</script>`}
            </pre>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-electric-blue mb-2">
              Firebase SDK Support
            </h3>
            <p className="text-gray-400 mb-4">
              Seamlessly integrate NeoPush within Firebase-based apps using
              native event hooks.
            </p>
            <pre className="bg-black text-sm text-orange-300 p-4 rounded-lg overflow-x-auto">
              {`import { getAnalytics, logEvent } from "firebase/analytics";
import { initializeApp } from "firebase/app";

const firebaseApp = initializeApp({ /* your config */ });
const analytics = getAnalytics(firebaseApp);

// Log a NeoPush-compatible event
logEvent(analytics, 'neopush_viewed_offer', {
  campaignId: 'flash_789',
  urgencyLevel: 'high',
});`}
            </pre>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-electric-blue mb-2">
              Webhooks for Instant Sync
            </h3>
            <p className="text-gray-400 mb-4">
              Connect NeoPush events to your own systems via webhooks.
            </p>
            <pre className="bg-black text-sm text-yellow-300 p-4 rounded-lg overflow-x-auto">
              {`POST /webhook/push-event

{
  "event": "user_converted",
  "campaign": "FlashSale",
  "timestamp": "2025-08-05T12:30:00Z"
}`}
            </pre>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-electric-blue mb-2">
              Prebuilt Integrations
            </h3>
            <p className="text-gray-400 mb-4">
              Instantly connect to tools like Zapier, Segment, or GTM.
            </p>
            <pre className="bg-black text-sm text-purple-300 p-4 rounded-lg overflow-x-auto">
              {`Zapier Trigger:
App: NeoPush
Event: New Conversion Logged
→ Action: Add to Google Sheet`}
            </pre>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-electric-blue mb-2">
              Custom Event Tracking
            </h3>
            <p className="text-gray-400 mb-4">
              Log any event that matters using our flexible tagging system.
            </p>
            <pre className="bg-black text-sm text-pink-300 p-4 rounded-lg overflow-x-auto">
              {`NeoPush.track('video_watch', {
  videoId: 'welcome123',
  duration: 120
});`}
            </pre>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-electric-blue mb-2">
              Role-Based API Keys
            </h3>
            <p className="text-gray-400 mb-4">
              Secure your integrations with granular access control.
            </p>
            <pre className="bg-black text-sm text-red-300 p-4 rounded-lg overflow-x-auto">
              {`POST /api/v1/keys
{
  "role": "analytics",
  "expires_in": 86400
}

// returns: { apiKey: "xyz123..." }`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

