import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CreditCard, Banknote, Smartphone, Building2, CheckCircle } from 'lucide-react';
import { COURSES, PAYMENT_INSTRUCTIONS } from '../constants';
import { PaymentMethod, Course } from '../types';

const Payment: React.FC = () => {
  const location = useLocation();
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(PaymentMethod.VODAFONE_CASH);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Initialize selected course from navigation state if available
  useEffect(() => {
    if (location.state && location.state.courseId) {
      setSelectedCourseId(location.state.courseId);
    }
  }, [location.state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this data to a backend
    setIsSubmitted(true);
  };

  const selectedCourse: Course | undefined = COURSES.find(c => c.id === selectedCourseId);

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h2>
          <p className="text-slate-600 mb-6">
            Thank you for enrolling in <strong>{selectedCourse?.title}</strong>. We will verify your payment and contact you shortly via email/phone.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="text-indigo-600 hover:underline font-medium"
          >
            Submit another payment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12 animate-fade-in">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 text-center">Checkout & Payment</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Order Summary */}
          <div className="md:col-span-1 order-2 md:order-1">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 sticky top-24">
               <h3 className="text-lg font-bold text-slate-800 mb-4">Order Summary</h3>
               <div className="mb-4">
                 <label className="block text-sm font-medium text-slate-600 mb-1">Select Course</label>
                 <select 
                    value={selectedCourseId}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                    className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2 border"
                 >
                   {COURSES.map(c => (
                     <option key={c.id} value={c.id}>{c.title}</option>
                   ))}
                 </select>
               </div>
               
               {selectedCourse && (
                 <div className="space-y-3">
                   <div className="aspect-video rounded-lg overflow-hidden">
                     <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-full object-cover" />
                   </div>
                   <div className="flex justify-between text-sm text-slate-600">
                     <span>Price:</span>
                     <span className="font-semibold">${selectedCourse.price}</span>
                   </div>
                   <div className="flex justify-between text-sm text-slate-600">
                     <span>Level:</span>
                     <span>{selectedCourse.level}</span>
                   </div>
                   <div className="border-t border-slate-100 pt-3 flex justify-between font-bold text-lg text-indigo-700">
                     <span>Total:</span>
                     <span>${selectedCourse.price}</span>
                   </div>
                 </div>
               )}
             </div>
          </div>

          {/* Payment Form */}
          <div className="md:col-span-2 order-1 md:order-2">
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-100">
              <form onSubmit={handleSubmit}>
                
                {/* Payment Methods */}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-slate-800 mb-4">1. Select Payment Method</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { type: PaymentMethod.VODAFONE_CASH, icon: Smartphone, label: "Vodafone" },
                      { type: PaymentMethod.PAYPAL, icon: CreditCard, label: "PayPal" },
                      { type: PaymentMethod.BANK_TRANSFER, icon: Building2, label: "Bank" },
                      { type: PaymentMethod.CASH, icon: Banknote, label: "Cash" }
                    ].map((item) => (
                      <label 
                        key={item.type}
                        className={`cursor-pointer flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
                          selectedMethod === item.type 
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                            : 'border-slate-200 hover:border-indigo-300 text-slate-600'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name="paymentMethod" 
                          value={item.type} 
                          checked={selectedMethod === item.type}
                          onChange={() => setSelectedMethod(item.type)}
                          className="hidden" 
                        />
                        <item.icon className="h-6 w-6 mb-2" />
                        <span className="text-xs font-semibold text-center">{item.label}</span>
                      </label>
                    ))}
                  </div>

                  {/* Dynamic Instructions */}
                  <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 flex items-start gap-3">
                    <div className="mt-0.5"><CheckCircle className="h-4 w-4 text-indigo-600"/></div>
                    <div>
                      <p className="font-semibold mb-1">Instruction for {selectedMethod}:</p>
                      <p>{PAYMENT_INSTRUCTIONS[selectedMethod]}</p>
                    </div>
                  </div>
                </div>

                {/* User Details */}
                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-4">2. Your Details</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                      <input type="text" required className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2.5 border" placeholder="John Doe" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                        <input type="email" required className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2.5 border" placeholder="john@example.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                        <input type="tel" required className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2.5 border" placeholder="+20 123 456 7890" />
                      </div>
                    </div>
                    {/* Optional Proof Upload */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Upload Receipt (Optional)</label>
                        <input type="file" className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"/>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                    Confirm Enrollment
                  </button>
                  <p className="text-xs text-slate-500 text-center mt-3">
                    By clicking confirm, you agree to our Terms of Service.
                  </p>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
