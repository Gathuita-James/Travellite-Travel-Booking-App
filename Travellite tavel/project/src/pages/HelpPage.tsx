import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';

export function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const faqCategories = [
    {
      title: 'Booking & Reservations',
      faqs: [
        {
          id: '1',
          question: 'How do I book a ticket?',
          answer: 'You can book a ticket by using our search form on the homepage. Enter your origin, destination, travel date, and number of passengers, then select from available options.',
        },
        {
          id: '2',
          question: 'Can I modify my booking?',
          answer: 'Yes, modifications are allowed depending on your fare type. Economy fares allow modifications with a $5 fee, while Business fares allow free modifications. Check your booking confirmation for specific policies.',
        },
        {
          id: '3',
          question: 'How do I cancel my booking?',
          answer: 'You can cancel your booking up to 24 hours before departure for Economy fares, and up to 12 hours for Business fares. Cancellation can be done through your booking confirmation email.',
        },
      ],
    },
    {
      title: 'Payment & Refunds',
      faqs: [
        {
          id: '4',
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, MasterCard, American Express), debit cards, and digital wallets like Apple Pay and Google Pay.',
        },
        {
          id: '5',
          question: 'When will I be charged?',
          answer: 'Your payment will be processed immediately upon booking confirmation. You will receive a receipt via email.',
        },
        {
          id: '6',
          question: 'How do refunds work?',
          answer: 'Refunds are processed according to your fare policies. Eligible refunds are processed back to your original payment method within 3-5 business days.',
        },
      ],
    },
    {
      title: 'Travel Information',
      faqs: [
        {
          id: '7',
          question: 'What should I bring?',
          answer: 'Please bring a valid photo ID and your booking confirmation (digital or printed). Check with your specific operator for luggage policies and restrictions.',
        },
        {
          id: '8',
          question: 'What if my bus is delayed?',
          answer: 'In case of delays, you will receive notifications via email and SMS. Our customer support team is available 24/7 to assist with rebooking if needed.',
        },
        {
          id: '9',
          question: 'Are there luggage restrictions?',
          answer: 'Most operators allow one carry-on bag and one checked bag. Size and weight restrictions vary by operator. Check your booking confirmation for specific details.',
        },
      ],
    },
  ];

  const allFaqs = faqCategories.flatMap(category => category.faqs);
  const filteredFaqs = searchTerm
    ? allFaqs.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allFaqs;

  const toggleFaq = (id: string) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-neutral-50 animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">How Can We Help?</h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto mb-8">
              Find answers to common questions or contact our support team
            </p>
            
            {/* Search Bar */}
            <div className="max-w-lg mx-auto relative">
              <Search className="absolute left-4 top-4 h-5 w-5 text-neutral-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for help..."
                className="w-full pl-12 pr-4 py-4 text-neutral-900 bg-white rounded-lg border-0 focus:ring-2 focus:ring-primary-300 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {searchTerm ? (
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                Search Results ({filteredFaqs.length})
              </h2>
              <div className="space-y-4">
                {filteredFaqs.map((faq) => (
                  <FaqItem
                    key={faq.id}
                    faq={faq}
                    isExpanded={expandedFaq === faq.id}
                    onToggle={() => toggleFaq(faq.id)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {faqCategories.map((category, categoryIndex) => (
                <div 
                  key={category.title} 
                  className="animate-slide-up"
                  style={{ animationDelay: `${categoryIndex * 0.1}s` }}
                >
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">{category.title}</h2>
                  <div className="space-y-4">
                    {category.faqs.map((faq) => (
                      <FaqItem
                        key={faq.id}
                        faq={faq}
                        isExpanded={expandedFaq === faq.id}
                        onToggle={() => toggleFaq(faq.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Still Need Help?</h2>
          <p className="text-xl text-neutral-600 mb-8">
            Our customer support team is available 24/7 to assist you
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 bg-neutral-50 rounded-lg">
              <h3 className="font-semibold text-neutral-900 mb-2">Email Support</h3>
              <p className="text-neutral-600">support@travellite.com</p>
            </div>
            <div className="p-6 bg-neutral-50 rounded-lg">
              <h3 className="font-semibold text-neutral-900 mb-2">Phone Support</h3>
              <p className="text-neutral-600">+1 (555) 123-4567</p>
            </div>
            <div className="p-6 bg-neutral-50 rounded-lg">
              <h3 className="font-semibold text-neutral-900 mb-2">Live Chat</h3>
              <p className="text-neutral-600">Available 24/7</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface FaqItemProps {
  faq: {
    id: string;
    question: string;
    answer: string;
  };
  isExpanded: boolean;
  onToggle: () => void;
}

function FaqItem({ faq, isExpanded, onToggle }: FaqItemProps) {
  return (
    <div className="bg-white border border-neutral-200 rounded-lg shadow-sm">
      <button
        onClick={onToggle}
        className="w-full text-left p-6 flex items-center justify-between hover:bg-neutral-50 transition-colors duration-200"
      >
        <span className="font-medium text-neutral-900">{faq.question}</span>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-neutral-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-neutral-500" />
        )}
      </button>
      {isExpanded && (
        <div className="px-6 pb-6">
          <p className="text-neutral-600 leading-relaxed">{faq.answer}</p>
        </div>
      )}
    </div>
  );
}