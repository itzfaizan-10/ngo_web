// src/pages/Home.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcaseMedical } from "react-icons/fa";
import { BiSolidInjection } from "react-icons/bi";
import { FaBabyCarriage } from "react-icons/fa";
import { FaHandHoldingMedical } from "react-icons/fa";

const Home = () => {
  const stats = [
    { number: '50,000+', label: 'Patients Treated' },
    { number: '25+', label: 'Countries' },
    { number: '500+', label: 'Medical Volunteers' },
    { number: '15', label: 'Years of Service' },
  ];

  const services = [
    {
      icon: <FaBriefcaseMedical />,
      title: 'Emergency Care',
      description: '24/7 emergency medical services for critical situations'
    },
    {
      icon: <BiSolidInjection /> ,
      title: 'Vaccination Programs',
      description: 'Community vaccination drives and immunization campaigns'
    },
    {
      icon: <FaBabyCarriage />,
      title: 'Maternal Health',
      description: 'Prenatal and postnatal care for mothers and newborns'
    },
    {
      icon: <FaHandHoldingMedical />,
      title: 'Medical Checkups',
      description: 'Regular health screenings and preventive care'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Healing Lives, Building Hope
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Providing quality healthcare to underserved communities worldwide. 
            Join us in making a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/donate"
              className="bg-blue-600 hover:text-black text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Donate Now
            </Link>
            <Link
              to="/volunteer"
              className="border-2 border-white hover:text-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors duration-200"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive medical services to communities in need, 
              focusing on preventive care and emergency response.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 text-center"
              >
                <div className="text-4xl mb-4 flex justify-center text-black">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-block bg-primary text-black px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-accent text-black py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Emergency Medical Assistance
          </h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            Need immediate medical help? Our emergency response team is available 24/7.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-accent px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Contact Emergency Services
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;