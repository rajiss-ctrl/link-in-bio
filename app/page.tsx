'use client';

import { useState } from 'react';
import { FaInstagram, FaTiktok, FaYoutube, FaTwitter } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function Home() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'success' | 'error' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(
        'https://<your-username>.usX.list-manage.com/subscribe/post-json?u=xxx&id=xxx&c=?',
        {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ EMAIL: email }),
        }
      );
      setStatus('success');
      toast.success('Thanks for subscribing!');
    } catch (error) {
      console.log(error);
      setStatus('error');
      toast.error('Oops! Something went wrong.');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-tr from-pink-100 via-white to-blue-100 text-center">
      {/* Enhanced Hero Section */}
      <section
        className="relative py-32 md:py-[13rem] px-4 text-white bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-matchmaker.webp')", backgroundSize:"contain" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/50 z-0" />
        <div className="relative z-10 max-w-2xl mx-auto text-center px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight drop-shadow-md mb-4">
            Hey, I&apos;m Luna 💕
          </h1>
         <p className="text-lg md:text-xl font-semibold text-white bg-black/40 px-4 py-2 rounded-lg drop-shadow-lg mb-6 max-w-fit">
            Matchmaker & Love Coach helping modern women find real love 💌
          </p>
          <a
            href="#book"
            className="inline-block bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 font-semibold rounded-full shadow-lg transition"
          >
            Book a Call 💬
          </a>
        </div>

        {/* Social Icons */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex gap-4">
          {[FaInstagram, FaTiktok, FaYoutube, FaTwitter].map((Icon, idx) => (
            <a
              key={idx}
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/30 transition"
            >
              <Icon />
            </a>
          ))}
        </div>
      </section>

      {/* Animated Links */}
      <section className="py-12 px-4 max-w-md mx-auto">
        {[
          'Get My Free Love Blueprint',
          'Watch My YouTube Tips',
          'Join My Love Circle',
        ].map((text, i) => (
          <motion.a
            key={i}
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="block bg-white py-4 px-6 mb-4 text-lg font-medium rounded-xl shadow hover:shadow-lg transition"
          >
            {text}
          </motion.a>
        ))}
      </section>

      {/* Book Call Section */}
      <section id="book" className="py-12 px-4 max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Ready to Find the One?</h2>
        <a
          href="https://calendly.com/your-booking-link"
          className="inline-block bg-pink-600 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-pink-700 transition"
        >
          Book a Free Call Now 💖
        </a>
      </section>

      {/* Email Opt-In with Mailchimp */}
      <section className="py-12 px-4 max-w-xl mx-auto">
        <h2 className="text-xl font-bold mb-2">Get My Weekly Love Notes 💌</h2>
        <p className="mb-4 text-gray-700">No spam. Just practical dating tips that work.</p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center gap-3"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-pink-600 text-white font-semibold rounded-md shadow hover:bg-pink-700 transition"
          >
            Subscribe
          </button>
        </form>
        {status === 'success' && (
          <p className="mt-3 text-green-600">Thanks for subscribing! 🎉</p>
        )}
        {status === 'error' && (
          <p className="mt-3 text-red-600">Something went wrong. Please try again.</p>
        )}
      </section>
    </main>
  );
}
