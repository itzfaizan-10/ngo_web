// src/pages/Contact.tsx
import React, { useState } from 'react';
import { MdOutlineEmail } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { FaHospitalAlt } from "react-icons/fa";
import { BsFillPostcardFill } from "react-icons/bs";
import { MdEmergency } from "react-icons/md";


const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    contactType: 'general'
  });

  const contactMethods = [
    {
      icon: <MdOutlineEmail />,
      title: 'Email Us',
      details: 'info@medicare-ngo.org',
      description: 'Send us an email and we\'ll respond within 24 hours',
      action: 'mailto:info@medicare-ngo.org'
    },
    {
      icon: <IoCall />,
      title: 'Call Us',
      details: '+1 (555) 123-HELP',
      description: 'Available Monday-Friday, 9AM-5PM EST',
      action: 'tel:+15551234357'
    },
    {
      icon: <FaHospitalAlt />,
      title: 'Emergency Line',
      details: '+1 (555) 123-EMER',
      description: '24/7 emergency medical assistance',
      action: 'tel:+15551236337'
    },
    {
      icon:<BsFillPostcardFill /> ,
      title: 'Visit Us',
      details: '123 Medical Center, Healthcare City',
      description: 'HC 12345, United States',
      action: 'https://maps.google.com'
    }
  ];

  const departments = [
    {
      name: 'Medical Services',
      email: 'medical@medicare-ngo.org',
      phone: '+1 (555) 123-MED1'
    },
    {
      name: 'Volunteer Coordination',
      email: 'volunteer@medicare-ngo.org',
      phone: '+1 (555) 123-VOL1'
    },
    {
      name: 'Donations & Funding',
      email: 'donations@medicare-ngo.org',
      phone: '+1 (555) 123-FUND'
    },
    {
      name: 'Partnerships',
      email: 'partnerships@medicare-ngo.org',
      phone: '+1 (555) 123-PART'
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submission:', formData);
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get In Touch
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            We're here to help. Contact us for medical assistance, volunteer opportunities, 
            or any questions about our work.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.action}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center group"
              >
                <div className="flex justify-center text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                  {method.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {method.title}
                </h3>
                <p className="text-primary font-semibold mb-2">
                  {method.details}
                </p>
                <p className="text-gray-600 text-sm">
                  {method.description}
                </p>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Contact Type
                    </label>
                    <select
                      value={formData.contactType}
                      onChange={(e) => handleInputChange('contactType', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="medical">Medical Assistance</option>
                      <option value="volunteer">Volunteer Opportunity</option>
                      <option value="donation">Donation Question</option>
                      <option value="partnership">Partnership</option>
                      <option value="emergency">Emergency</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Message *
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-black py-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Department Contacts & Info */}
            <div className="space-y-8">
              {/* Department Contacts */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Department Contacts
                </h3>
                <div className="space-y-4">
                  {departments.map((dept, index) => (
                    <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                      <h4 className="font-semibold text-gray-800 mb-1">
                        {dept.name}
                      </h4>
                      <p className="text-sm text-gray-600 mb-1">
                        {dept.email}
                      </p>
                      <p className="text-sm text-gray-600">
                        {dept.phone}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Banner */}
              <div className="bg-accent text-black rounded-lg shadow-lg p-6">
                <div className="text-3xl mb-3"><MdEmergency /></div>
                <h3 className="text-xl  font-bold mb-2">
                  Medical Emergency?
                </h3>
                <p className="mb-4">
                  If this is a medical emergency, please call our 24/7 emergency line immediately.
                </p>
                <a
                  href="tel:+15551236337"
                  className="inline-block bg-white text-accent px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
                >
                  Call Emergency Line
                </a>
              </div>

              {/* Response Time */}
              <div className="bg-primary text-black rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold mb-2">
                  Response Time
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    General inquiries: 24-48 hours
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    Medical questions: 12-24 hours
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    Emergency contacts: Immediately
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                How quickly do you respond to medical emergencies?
              </h3>
              <p className="text-gray-600">
                Our emergency response teams are available 24/7 and typically respond within 
                30 minutes in urban areas and 2 hours in remote locations.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Do you provide services for free?
              </h3>
              <p className="text-gray-600">
                Yes, all our medical services are provided completely free of charge to 
                patients in need. We're funded through donations and grants.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                How can I verify the legitimacy of donation requests?
              </h3>
              <p className="text-gray-600">
                All official donation requests will come through our verified channels: 
                our website, official email addresses, or authorized representatives. 
                Never share financial information through unverified channels.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;