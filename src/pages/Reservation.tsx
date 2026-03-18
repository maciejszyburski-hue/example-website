import React, { useState } from 'react';
import { Calendar, Users, Clock, Mail, Phone, User, CheckCircle, PartyPopper } from 'lucide-react';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '1',
    type: 'birthday', // birthday, event, table
    notes: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call / Email sending
    setTimeout(() => {
      setStatus('success');
      // In a real app, this is where we would call:
      // await emailService.sendReservation(formData);
      console.log('Reservation submitted:', formData);
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in duration-300">
          <PartyPopper className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Request Received!</h1>
        <p className="text-xl text-gray-600 mb-8">
          Thanks {formData.name}! We've received your reservation request for {formData.date} at {formData.time}.
        </p>
        <div className="bg-blue-50 p-6 rounded-2xl max-w-lg mx-auto mb-8 border border-blue-100">
          <h3 className="font-bold text-blue-800 mb-2">What happens next?</h3>
          <p className="text-blue-700">
            We've sent a confirmation email to <strong>{formData.email}</strong>. 
            Our team will review your request and contact you within 24 hours to finalize the details.
          </p>
        </div>
        <button 
          onClick={() => setStatus('idle')}
          className="text-mcd-red font-bold hover:underline"
        >
          Make another reservation
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Side: Content */}
        <div className="lg:w-1/2">
          <span className="bg-mcd-yellow text-mcd-black font-bold px-4 py-1 rounded-full text-sm mb-6 uppercase tracking-wide inline-block">
            Book a Party
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Celebrate with us at McDonald's
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            From birthday parties to team events, we make every celebration special. 
            Reserve a space today and let us handle the food and fun.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {[
              { icon: PartyPopper, title: "Birthday Parties", desc: "Games, Happy Meals, and a dedicated host." },
              { icon: Users, title: "Group Events", desc: "Perfect for sports teams and school groups." },
              { icon: Clock, title: "Reserved Seating", desc: "Secure your spot during busy hours." },
              { icon: CheckCircle, title: "Hassle Free", desc: "We take care of setup and cleanup." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="bg-red-50 p-3 rounded-xl h-fit">
                  <item.icon className="w-6 h-6 text-mcd-red" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg rotate-1 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1530103862676-de3c9da59af7?q=80&w=2669&auto=format&fit=crop" 
              alt="Birthday Party" 
              className="w-full h-64 object-cover"
            />
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:w-1/2">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
            <h2 className="text-2xl font-bold mb-6">Reservation Details</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <User className="w-4 h-4" /> Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-mcd-yellow outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Phone className="w-4 h-4" /> Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-mcd-yellow outline-none transition-all"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <Mail className="w-4 h-4" /> Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-mcd-yellow outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-mcd-yellow outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-mcd-yellow outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Users className="w-4 h-4" /> Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-mcd-yellow outline-none transition-all"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <PartyPopper className="w-4 h-4" /> Occasion
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-mcd-yellow outline-none transition-all"
                  >
                    <option value="birthday">Birthday Party</option>
                    <option value="team">Team Event</option>
                    <option value="school">School Trip</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Special Requests</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-mcd-yellow outline-none transition-all resize-none"
                  placeholder="Any dietary requirements or special setup needed?"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-mcd-red text-white font-bold py-4 rounded-xl shadow-lg hover:bg-red-700 transition-all transform hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {status === 'submitting' ? (
                  <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  'Request Reservation'
                )}
              </button>
              
              <p className="text-xs text-center text-gray-500 mt-4">
                By submitting this form, you agree to our Privacy Policy. 
                This is a demo form and does not send real emails yet.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
