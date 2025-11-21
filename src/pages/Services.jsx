// src/pages/Services.tsx
import React from 'react';
import { FaAmbulance } from "react-icons/fa";
import { GiMedicines } from "react-icons/gi";
import { FaBabyCarriage } from "react-icons/fa";
import { FaVirusCovid } from "react-icons/fa6";
import { FaHeadSideVirus } from "react-icons/fa";
import { FaHospital } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      icon: <FaAmbulance />,
      title: 'Emergency Medical Services',
      description: '24/7 emergency response teams equipped to handle critical medical situations including trauma care, disaster response, and life-saving interventions.',
      features: ['Ambulance Services', 'Trauma Care', 'Disaster Response', 'Emergency Surgery']
    },
    {
      icon: <GiMedicines />,
      title: 'Primary Healthcare',
      description: 'Comprehensive primary care services including routine checkups, chronic disease management, and basic laboratory services.',
      features: ['Routine Checkups', 'Chronic Care', 'Lab Services', 'Medication Dispensing']
    },
    {
      icon: <FaBabyCarriage />,
      title: 'Maternal & Child Health',
      description: 'Specialized care for mothers and children including prenatal care, delivery services, vaccination programs, and pediatric care.',
      features: ['Prenatal Care', 'Childbirth Services', 'Vaccinations', 'Pediatric Care']
    },
    {
      icon: <FaVirusCovid />  ,
      title: 'Infectious Disease Control',
      description: 'Prevention and treatment of infectious diseases through community education, testing, and treatment programs.',
      features: ['HIV/AIDS Care', 'TB Treatment', 'Malaria Prevention', 'COVID-19 Response']
    },
    {
      icon: <FaHeadSideVirus />,
      title: 'Mental Health Services',
      description: 'Counseling and psychiatric services for individuals and communities affected by trauma, stress, and mental health disorders.',
      features: ['Counseling', 'Crisis Intervention', 'Group Therapy', 'Psychiatric Care']
    },
    {
      icon: <FaHospital />,
      title: 'Surgical Services',
      description: 'Essential surgical procedures including emergency surgeries, obstetric surgeries, and basic orthopedic procedures.',
      features: ['Emergency Surgery', 'Obstetric Surgery', 'Minor Procedures', 'Post-op Care']
    }
  ];

  const programs = [
    {
      title: 'Mobile Medical Units',
      description: 'Bringing healthcare directly to remote communities through fully equipped mobile clinics.'
    },
    {
      title: 'Community Health Training',
      description: 'Training local community health workers to provide basic care and health education.'
    },
    {
      title: 'Telemedicine Services',
      description: 'Remote consultations and medical advice through our digital health platform.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Medical Services
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive healthcare services designed to meet the needs of underserved communities. 
            From emergency response to preventive care, we're here to serve.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="text-4xl flex-shrink-0">{service.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {service.description}
                      </p>
                      <ul className="grid grid-cols-2 gap-2">
                        {service.features.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center text-gray-700"
                          >
                            <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Programs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
            Special Programs & Initiatives
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Beyond our core services, we run specialized programs to address unique community needs 
            and expand our reach to the most vulnerable populations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="bg-secondary text-black p-8 rounded-lg text-center"
              >
                <h3 className="text-xl font-semibold mb-4">{program.title}</h3>
                <p>{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Need Our Services?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Whether you need emergency medical assistance or want to learn more about our programs, 
            we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Contact Emergency Services
            </button>
            <button className="border-2 border-white text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors duration-200">
              Request Information
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;