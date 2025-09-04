import React from 'react';

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-neutral-50 animate-fade-in">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white p-8 rounded-lg shadow-md border border-neutral-200">
          <h1 className="text-3xl font-bold text-neutral-900 mb-8">Privacy Policy</h1>
          
          <div className="prose prose-neutral max-w-none space-y-6">
            <p className="text-neutral-600 leading-relaxed">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Information We Collect</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                We collect information you provide directly to us, such as when you:
              </p>
              <ul className="list-disc list-inside text-neutral-600 space-y-2 ml-4">
                <li>Create an account or make a booking</li>
                <li>Contact us for customer support</li>
                <li>Subscribe to our newsletter</li>
                <li>Use our website or mobile application</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">How We Use Your Information</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-neutral-600 space-y-2 ml-4">
                <li>Process and manage your bookings</li>
                <li>Send booking confirmations and travel updates</li>
                <li>Provide customer support</li>
                <li>Improve our services and user experience</li>
                <li>Send promotional communications (with your consent)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Information Sharing</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                We may share your information with:
              </p>
              <ul className="list-disc list-inside text-neutral-600 space-y-2 ml-4">
                <li>Bus operators to facilitate your travel</li>
                <li>Payment processors for transaction processing</li>
                <li>Service providers who assist in our operations</li>
                <li>Legal authorities when required by law</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Data Security</h2>
              <p className="text-neutral-600 leading-relaxed">
                We implement appropriate security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. This includes encryption, 
                secure servers, and regular security assessments.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Your Rights</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                Depending on your location, you may have the right to:
              </p>
              <ul className="list-disc list-inside text-neutral-600 space-y-2 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Delete your personal information</li>
                <li>Object to processing of your information</li>
                <li>Data portability</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Cookies and Tracking</h2>
              <p className="text-neutral-600 leading-relaxed">
                We use cookies and similar technologies to enhance your experience, analyze usage patterns, 
                and provide personalized content. You can control cookie preferences through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Contact Us</h2>
              <p className="text-neutral-600 leading-relaxed">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="mt-4 p-4 bg-neutral-50 rounded-lg">
                <p className="text-neutral-600">
                  Email: privacy@travellite.com<br />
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