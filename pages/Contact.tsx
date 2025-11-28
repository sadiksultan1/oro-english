import React from 'react';
import { Mail, Phone, MessageCircle, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-slate-600">Have questions? We are here to help you start your journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full">
                <Phone className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Phone Support</h3>
                <p className="text-slate-500 text-sm mb-2">Mon-Fri from 9am to 5pm</p>
                <a href="tel:+201000000000" className="text-indigo-600 font-semibold hover:underline">+20 100 000 0000</a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="bg-green-100 p-3 rounded-full">
                <MessageCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">WhatsApp</h3>
                <p className="text-slate-500 text-sm mb-2">Instant messaging support</p>
                <a href="https://wa.me/201000000000" className="text-indigo-600 font-semibold hover:underline">Chat on WhatsApp</a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="bg-sky-100 p-3 rounded-full">
                <Send className="h-6 w-6 text-sky-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Telegram</h3>
                <p className="text-slate-500 text-sm mb-2">Join our channel for updates</p>
                <a href="#" className="text-indigo-600 font-semibold hover:underline">t.me/learnenglish</a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="bg-orange-100 p-3 rounded-full">
                <Mail className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Email</h3>
                <p className="text-slate-500 text-sm mb-2">Send us your queries</p>
                <a href="mailto:info@learnenglish.academy" className="text-indigo-600 font-semibold hover:underline">info@learnenglish.academy</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input type="text" className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-3 border" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-3 border" placeholder="you@company.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea rows={4} className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-3 border" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-slate-900 text-white font-bold py-3 px-4 rounded-lg hover:bg-slate-800 transition-colors">
                SendMessage
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
