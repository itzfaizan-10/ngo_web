// src/pages/About.tsx
import React from 'react';
import { MdOutlineFlightTakeoff } from "react-icons/md";
import { TbTargetArrow } from "react-icons/tb";
import { FaHeartbeat } from "react-icons/fa";
import { AiFillThunderbolt } from "react-icons/ai";
import { FaHandshake } from "react-icons/fa";

const About = () => {
  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Medical Director',
      description: '20+ years of experience in humanitarian medicine'
    },
    {
      name: 'Michael Chen',
      role: 'Operations Manager',
      description: 'Specializes in logistics and field operations'
    },
    {
      name: 'Dr. Maria Rodriguez',
      role: 'Head of Pediatrics',
      description: 'Pediatric care specialist with 15 years experience'
    },
    {
      name: 'James Wilson',
      role: 'Volunteer Coordinator',
      description: 'Manages our global network of medical volunteers'
    }
  ];

  const milestones = [
    { year: '2009', event: 'MediCare NGO Founded' },
    { year: '2012', event: 'Expanded to 10 Countries' },
    { year: '2015', event: 'Treated 100,000th Patient' },
    { year: '2020', event: 'COVID-19 Emergency Response' },
    { year: '2024', event: 'Digital Health Initiative Launched' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-600 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About MediCare NGO
            </h1>
            <p className="text-xl mb-8">
              For over 15 years, we have been dedicated to providing quality healthcare 
              to underserved communities around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-black text-3xl font-bold mb-4">
                <TbTargetArrow /> 
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
              <p className="text-gray-600">
                To provide accessible, quality healthcare to underserved communities worldwide, 
                regardless of their ability to pay. We believe that healthcare is a fundamental 
                human right and work tirelessly to make this a reality.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-3xl text-black font-bold mb-4">
                <MdOutlineFlightTakeoff />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
              <p className="text-gray-600">
                A world where every individual has access to quality healthcare services. 
                We envision communities where preventable diseases are eliminated and 
                everyone can receive medical care with dignity and respect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Our Journey
          </h2>
          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-center mb-8">
                <div className="flex-shrink-0 w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {milestone.year}
                </div>
                <div className="ml-6 flex-grow">
                  <div className="bg-gray-100 p-6 rounded-lg">
                    <p className="text-gray-800 font-semibold">{milestone.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Meet Our Leadership Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center text-gray-600">
                  Avatar
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-black text-3xl mx-auto mb-4">
                <FaHeartbeat />
              </div>
              <h3 className="text-xl font-semibold mb-3">Compassion</h3>
              <p className="text-gray-600">
                We treat every patient with empathy, dignity, and respect.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-black text-3xl mx-auto mb-4">
                <AiFillThunderbolt />
              </div>
              <h3 className="text-xl font-semibold mb-3">Excellence</h3>
              <p className="text-gray-600">
                We maintain the highest standards in medical care and service.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-black text-3xl mx-auto mb-4">
                <FaHandshake />
              </div>
              <h3 className="text-xl font-semibold mb-3">Collaboration</h3>
              <p className="text-gray-600">
                We work together with communities and partners for greater impact.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;