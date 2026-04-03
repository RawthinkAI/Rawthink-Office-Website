import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Meta from '../components/Meta';
import PageShell from '../components/PageShell';
import SectionTitle from '../components/SectionTitle';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.scroll-glow-item'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('shadow-glow-scroll');
          } else {
            entry.target.classList.remove('shadow-glow-scroll');
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.25,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    // Formspree endpoint (env key preferred, fallback hardwrap)
    const formspreeEndpoint = process.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mykbnyde';

    if (!formspreeEndpoint || formspreeEndpoint.includes('YOUR_FORM_ID_HERE')) {
      setStatus('Backend endpoint missing. Please set VITE_FORMSPREE_ENDPOINT in .env');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message,
          _subject: `New Contact Form Message from ${formData.name}`,
          _replyto: formData.email,
        }),
      });

      if (response.ok) {
        setStatus('Message sent successfully! We\'ll get back to you soon.');
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('Failed to send message. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell variant="contact">
      <Meta
        title="Contact Us - Rawthink"
        description="Get in touch with Rawthink. We'd love to hear from you and discuss how we can help with your projects."
      />

      <div className="min-h-screen bg-base px-4 py-16 md:px-8 lg:px-16" style={{ background: 'linear-gradient(150deg, #f8f6f1 0%, #eaf2fb 50%, #ffffff 100%)' }}>
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-16 text-center">
            <SectionTitle
              eyebrow="Get In Touch"
              title="Let's Start a Conversation"
              description="Have a project in mind or just want to chat? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
            />
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-8"
            >
              <motion.div
                initial={{ y: 0, opacity: 1 }}
                whileHover={{ y: -8, scale: 1.01, boxShadow: '0 14px 28px rgba(0,0,0,0.12)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 17 }}
                className="rounded-lg bg-panel p-6 shadow-glow scroll-glow-item"
              >
                <h3 className="mb-4 text-xl font-semibold text-[#3d2c1d] md:text-2xl">Contact Information</h3>
                <div className="space-y-4 text-text/70">
                  <div className="flex items-center space-x-3">
                    <svg className="h-5 w-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>rawthinkofficial.org@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="h-5 w-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Location: Global (Remote Work)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="h-5 w-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Response Time: Within 24 hours</span>
                  </div>
                </div>
              </motion.div>

              {/* Services */}
              <motion.div
                initial={{ y: 0, opacity: 1 }}
                whileHover={{ y: -8, scale: 1.01, boxShadow: '0 14px 28px rgba(0,0,0,0.12)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 17 }}
                className="rounded-lg bg-panel p-6 shadow-glow scroll-glow-item"
              >
                <h4 className="mb-3 text-lg font-semibold text-text">Our Services</h4>
                <ul className="space-y-2 text-sm text-text/70">
                  <li>• AI Services & Solutions</li>
                  <li>• Website Development</li>
                  <li>• App Design & Development</li>
                  <li>• UI/UX Design</li>
                  <li>• Future AI Projects</li>
                  <li>• Enterprise Digital Solutions</li>
                </ul>
              </motion.div>

              {/* What to Expect */}
              <motion.div
                initial={{ y: 0, opacity: 1 }}
                whileHover={{ y: -8, scale: 1.01, boxShadow: '0 14px 28px rgba(0,0,0,0.12)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 17 }}
                className="rounded-lg bg-panel p-6 shadow-glow scroll-glow-item"
                style={{ backgroundColor: 'rgba(210, 180, 140, 0.25)', borderColor: 'rgba(155, 118, 83, 0.3)' }}
              >
                <h4 className="mb-3 text-lg font-semibold text-[#3d2c1d]">What to Expect</h4>
                <ul className="space-y-2 text-sm text-[#4b3521]">
                  <li>• We'll review your message within 24 hours</li>
                  <li>• For projects, we'll discuss requirements and timeline</li>
                  <li>• We work with clients globally</li>
                  <li>• All inquiries are treated with confidentiality</li>
                </ul>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5, scale: 1.01, boxShadow: '0 18px 30px rgba(0,0,0,0.15)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="rounded-lg bg-white/85 p-6 shadow-glow md:p-8 scroll-glow-item"
              style={{ border: '1px solid rgba(155, 118, 83, 0.3)', backdropFilter: 'blur(10px)' }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full rounded-md border border-amber-300 bg-white/90 px-3 py-2 text-[#3d2c1d] placeholder-[#8c6f49] focus:border-[#a87f48] focus:outline-none focus:ring-1 focus:ring-[#a87f48]"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full rounded-md border border-amber-300 bg-white/90 px-3 py-2 text-[#3d2c1d] placeholder-[#8c6f49] focus:border-[#a87f48] focus:outline-none focus:ring-1 focus:ring-[#a87f48]"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-text">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-amber-300 bg-white/90 px-3 py-2 text-[#3d2c1d] placeholder-[#8c6f49] focus:border-[#a87f48] focus:outline-none focus:ring-1 focus:ring-[#a87f48]"
                    placeholder="Your company (optional)"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full resize-none rounded-md border border-amber-300 bg-white/90 px-3 py-2 text-[#3d2c1d] placeholder-[#8c6f49] focus:border-[#a87f48] focus:outline-none focus:ring-1 focus:ring-[#a87f48]"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                {/* Status Message */}
                {status && (
                  <div className={`rounded-md p-3 text-sm ${
                    status.includes('successfully')
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    {status}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-md bg-accent px-4 py-3 font-semibold text-base text-black transition-all hover:bg-accent/90 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-panel disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center space-x-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending...</span>
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
