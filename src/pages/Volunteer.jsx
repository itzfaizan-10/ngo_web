// src/pages/Volunteer.tsx
import React, { useState } from 'react';
import { FaUserDoctor } from "react-icons/fa6";
import { PiStudentBold } from "react-icons/pi";
import { FaHandshake } from "react-icons/fa";
import { MdHomeWork } from "react-icons/md";
import { RiEarthFill } from "react-icons/ri";
import { RiBookShelfLine } from "react-icons/ri";
// import { FaHandshake } from "react-icons/fa";
import { LiaNewspaper } from "react-icons/lia";
import { IoMdPaper } from "react-icons/io";


const Volunteer = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    profession: '',
    experience: '',
    availability: '',
    skills: [] ,
    message: ''
  });

  const volunteerRoles = [
    {
      title: 'Medical Professional',
      icon: <FaUserDoctor />,
      description: 'Doctors, nurses, and healthcare providers for direct patient care',
      requirements: ['Medical Degree/License', '2+ years experience', 'Flexible schedule']
    },
    {
      title: 'Medical Student',
      icon:<PiStudentBold /> ,
      description: 'Students pursuing medical degrees to assist and learn',
      requirements: ['Currently enrolled', 'Basic medical knowledge', 'Supervision required']
    },
    {
      title: 'Support Staff',
      icon: <FaHandshake />,
      description: 'Administrative, logistics, and operational support roles',
      requirements: ['Organizational skills', 'Team player', 'Flexible availability']
    },
    {
      title: 'Community Health Worker',
      icon: <MdHomeWork />,
      description: 'Local volunteers for community outreach and education',
      requirements: ['Local language', 'Community knowledge', 'Teaching ability']
    }
  ];

  const skills = [
    'Emergency Medicine', 'Pediatrics', 'Surgery', 'Nursing', 'Pharmacy',
    'Laboratory Tech', 'Mental Health', 'Public Health', 'Administration',
    'Logistics', 'Translation', 'Teaching', 'IT Support', 'Fundraising'
  ];

  const handleSkillToggle = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Volunteer application:', formData);
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary to-green-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Join Our Volunteer Team
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Make a direct impact in providing healthcare to those in need. 
            Your skills and time can save lives.
          </p>
        </div>
      </section>

      {/* Volunteer Roles */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
            Volunteer Opportunities
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            We have various roles available for medical professionals, students, 
            and support staff. Find the perfect opportunity to contribute.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {volunteerRoles.map((role, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{role.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {role.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {role.description}
                </p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800 text-sm">Requirements:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {role.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Volunteer Application
              </h2>
              <p className="text-gray-600">
                Fill out the form below and we'll get back to you within 2-3 business days.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="bg-gray-100 shadow-lg p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Professional Information */}
              <div className="bg-gray-100 shadow-lg p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Professional Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Profession/Title"
                    value={formData.profession}
                    onChange={(e) => handleInputChange('profession', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Years of Experience"
                    value={formData.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
                <select
                  value={formData.availability}
                  onChange={(e) => handleInputChange('availability', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                >
                  <option value="">Select Availability</option>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="weekends">Weekends Only</option>
                  <option value="flexible">Flexible</option>
                  <option value="emergency">Emergency Response</option>
                </select>
              </div>

              {/* Skills */}
              <div className="bg-gray-100 shadow-lg p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Skills & Qualifications
                </h3>
                <p className="text-gray-600 mb-4">
                  Select all that apply to your experience and qualifications:
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {skills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => handleSkillToggle(skill)}
                      className={`p-3 rounded-lg border text-center text-sm transition-colors ${
                        formData.skills.includes(skill)
                          ? 'border-primary bg-blue-50 text-primary font-semibold'
                          : 'border-gray-300 text-gray-600 hover:border-primary'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Additional Information */}
              <div className="bg-gray-100 shadow-lg p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Additional Information
                </h3>
                <textarea
                  placeholder="Tell us about your motivation to volunteer, relevant experience, or any other information you'd like to share..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-green-500 text-white py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors duration-200"
              >
                Submit Application
              </button>

              <p className="text-sm text-gray-500 text-center">
                By submitting this form, you agree to our privacy policy and consent to being 
                contacted about volunteer opportunities.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Volunteer Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-black  text-3xl mx-auto mb-4">
                <RiEarthFill />
              </div>
              <h3 className="text-xl font-semibold mb-3">Global Impact</h3>
              <p className="text-gray-600">
                Make a real difference in communities that need it most
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-black text-3xl mx-auto mb-4">
                <RiBookShelfLine />
              </div>
              <h3 className="text-xl font-semibold mb-3">Training</h3>
              <p className="text-gray-600">
                Receive specialized training and professional development
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-black text-3xl mx-auto mb-4">
                <FaHandshake />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-gray-600">
                Join a network of dedicated healthcare professionals
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-black text-3xl mx-auto mb-4">
                <IoMdPaper />
              </div>
              <h3 className="text-xl font-semibold mb-3">Certification</h3>
              <p className="text-gray-600">
                Receive official recognition for your service
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;