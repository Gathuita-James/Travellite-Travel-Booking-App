import React from 'react';

export function TermsPage() {
  return (
    <div className="min-h-screen bg-neutral-50 animate-fade-in">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white p-8 rounded-lg shadow-md border border-neutral-200">
          <h1 className="text-3xl font-bold text-neutral-900 mb-8">Terms of Service</h1>
          
          <div className="prose prose-neutral max-w-none space-y-6">
            <p className="text-neutral-600 leading-relaxed">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-neutral-600 leading-relaxed">
                By accessing and using Travellite's services, you accept and agree to be bound by the terms 
                and provision of this agreement. These Terms of Service govern your use of our website, 
                mobile application, and booking services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">2. Booking and Reservations</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                When you make a booking through Travellite:
              </p>
              <ul className="list-disc list-inside text-neutral-600 space-y-2 ml-4">
                <li>You agree to provide accurate and complete information</li>
                <li>You are responsible for ensuring passenger details are correct</li>
                <li>Booking confirmations are sent via email and constitute a contract</li>
                <li>Prices are subject to availability and may change</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">3. Cancellation and Refunds</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                Cancellation and refund policies vary by fare type:
              </p>
              <ul className="list-disc list-inside text-neutral-600 space-y-2 ml-4">
                <li>Economy fares: Free cancellation up to 24 hours before departure</li>
                <li>Business fares: Free cancellation up to 12 hours before departure</li>
                <li>Refunds are processed to the original payment method within 3-5 business days</li>
                <li>No-show passengers are not eligible for refunds</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">4. Passenger Responsibilities</h2>
              <ul className="list-disc list-inside text-neutral-600 space-y-2 ml-4">
                <li>Arrive at the departure location at least 30 minutes before scheduled departure</li>
                <li>Carry valid photo identification</li>
                <li>Comply with operator policies regarding luggage and conduct</li>
                <li>Respect other passengers and crew members</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">5. Limitation of Liability</h2>
              <p className="text-neutral-600 leading-relaxed">
                Travellite acts as an intermediary between passengers and bus operators. We are not liable 
                for delays, cancellations, or service issues caused by operators, weather conditions, or 
                other circumstances beyond our control. Our liability is limited to the cost of your booking.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">6. Privacy and Data Protection</h2>
              <p className="text-neutral-600 leading-relaxed">
                We collect and process personal information as outlined in our Privacy Policy. By using 
                our services, you consent to the collection and use of information in accordance with 
                our privacy practices.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">7. Changes to Terms</h2>
              <p className="text-neutral-600 leading-relaxed">
                We reserve the right to modify these terms at any time. Changes will be posted on this 
                page with an updated effective date. Continued use of our services constitutes acceptance 
                of modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">8. Contact Information</h2>
              <p className="text-neutral-600 leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-neutral-50 rounded-lg">
                <p className="text-neutral-600">
                  Email: legal@travellite.com<br />
                  Phone: +1 (555) 123-4567<br />
                  Address: 123 Travel Street, City, State 12345
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}