import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { SEO } from '../components/SEO';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-6xl mx-auto py-12">
      <SEO title="Contact Us - NexusBlog" description="Get in touch with the team at NexusBlog." />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div>
            <h1 className="text-5xl font-black tracking-tighter uppercase mb-6">Say Hello</h1>
            <p className="text-neutral-500 text-lg leading-relaxed max-w-md">
              Have a question, feedback, or a partnership idea? We'd love to hear from you. Our team typically responds within 24-48 hours.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-neutral-50 rounded-xl text-blue-600">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-1">Email Us</h4>
                <p className="text-neutral-500">hello@nexusblog.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-3 bg-neutral-50 rounded-xl text-blue-600">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-1">Call Us</h4>
                <p className="text-neutral-500">+1 (555) 000-0000</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-neutral-50 rounded-xl text-blue-600">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-1">Our Office</h4>
                <p className="text-neutral-500">123 Editorial Way, Suite 400<br />San Francisco, CA 94103</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-neutral-50 rounded-3xl p-8 md:p-12 border border-neutral-100">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mb-4">
                <Send size={32} />
              </div>
              <h2 className="text-2xl font-bold">Message Sent!</h2>
              <p className="text-neutral-500">Thanks for reaching out. We'll get back to you shortly.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-bold text-blue-600 hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-neutral-400">First Name</label>
                  <input type="text" required className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-neutral-900 transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Last Name</label>
                  <input type="text" required className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-neutral-900 transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Email Address</label>
                <input type="email" required className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-neutral-900 transition-colors" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Subject</label>
                <select className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-neutral-900 transition-colors">
                  <option>General Inquiry</option>
                  <option>Advertising / Sponsorship</option>
                  <option>Guest Post Proposal</option>
                  <option>Technical Issue</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Your Message</label>
                <textarea required rows={5} className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-neutral-900 transition-colors resize-none" placeholder="How can we help?"></textarea>
              </div>
              <button type="submit" className="w-full bg-neutral-900 text-white font-bold py-4 rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
