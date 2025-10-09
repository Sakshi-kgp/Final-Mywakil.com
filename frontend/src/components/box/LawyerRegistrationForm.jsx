
import React, { useState } from 'react';
import './LawyerRegistrationForm.css';

const LawyerRegistrationForm = () => {
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    fatherHusbandName: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    category: '',
    age: '',

    // Contact Information
    permanentAddress: '',
    localAddress: '',
    city: '',
    state: '',
    pinCode: '',
    mobileNumber: '',
    email: '',
    alternatePhone: '',

    // Professional Information
    enrollmentNumber: '',
    enrollmentDate: '',
    barCouncilName: '',
    placeOfPractice: '',
    courtAffiliation: '',
    yearsOfExperience: '',
    designation: '',

    // Practice Areas
    practiceAreas: [],
    specializations: '',
    languagesKnown: [],

    // Educational Qualifications
    llbCollege: '',
    llbYear: '',
    llbGrade: '',
    graduationDegree: '',
    graduationCollege: '',
    graduationYear: '',
    otherQualifications: '',

    // Professional Details
    currentPosition: '',
    firmName: '',
    notableCases: '',
    achievements: '',
    certifications: '',
    publications: '',

    // Additional Information
    profileBio: '',
    consultationFee: '',
    availableHours: '',
    emergencyConsultation: false,
    onlineConsultation: false,

    // Documents
    profilePhoto: null,
    resume: null
  });

  const practiceAreaOptions = [
    'Civil Law', 'Criminal Law', 'Family Law', 'Corporate Law', 'Property Law',
    'Labor Law', 'Tax Law', 'Constitutional Law', 'Immigration Law',
    'Intellectual Property', 'Environmental Law', 'Consumer Protection',
    'Banking Law', 'Insurance Law', 'Cyber Law', 'Medical Negligence'
  ];

  const languageOptions = [
    'Hindi', 'English', 'Bengali', 'Telugu', 'Tamil', 'Marathi', 
    'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Urdu', 'Sanskrit'
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCheckboxChange = (e, fieldName) => {
    const { value, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [fieldName]: checked 
        ? [...prevState[fieldName], value]
        : prevState[fieldName].filter(item => item !== value)
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: files[0]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    // Add form submission logic here
    alert('Form submitted successfully! ');
  };

  return (
    <div className="lawyer-registration-container">
      <div className="form-header">
        <h1>Lawyer Registration Form</h1>
        <p>Join Wakil.com - Connect with clients and grow your practice</p>
      </div>

      <form onSubmit={handleSubmit} className="lawyer-registration-form">

        {/* Personal Information Section */}
        <div className="form-section">
          <h2>Personal Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="fatherHusbandName">Father's/Husband's Name *</label>
              <input
                type="text"
                id="fatherHusbandName"
                name="fatherHusbandName"
                value={formData.fatherHusbandName}
                onChange={handleInputChange}
                required
                placeholder="Enter father's or husband's name"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dateOfBirth">Date of Birth *</label>
              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                placeholder="Age"
                min="21"
                max="80"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="gender">Gender *</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="maritalStatus">Marital Status</label>
              <select
                id="maritalStatus"
                name="maritalStatus"
                value={formData.maritalStatus}
                onChange={handleInputChange}
              >
                <option value="">Select Status</option>
                <option value="married">Married</option>
                <option value="unmarried">Unmarried</option>
                <option value="divorced">Divorced</option>
                <option value="widowed">Widowed</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="">Select Category</option>
                <option value="general">General</option>
                <option value="obc">OBC</option>
                <option value="sc">SC</option>
                <option value="st">ST</option>
                <option value="ews">EWS</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="profilePhoto">Profile Photo</label>
              <input
                type="file"
                id="profilePhoto"
                name="profilePhoto"
                onChange={handleFileChange}
                accept="image/*"
                className="file-input"
              />
            </div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="form-section">
          <h2>Contact Information</h2>
          <div className="form-group full-width">
            <label htmlFor="permanentAddress">Permanent Address *</label>
            <textarea
              id="permanentAddress"
              name="permanentAddress"
              value={formData.permanentAddress}
              onChange={handleInputChange}
              required
              placeholder="Enter your permanent address"
              rows="3"
            ></textarea>
          </div>

          <div className="form-group full-width">
            <label htmlFor="localAddress">Local/Current Address</label>
            <textarea
              id="localAddress"
              name="localAddress"
              value={formData.localAddress}
              onChange={handleInputChange}
              placeholder="Enter your current address (if different from permanent)"
              rows="3"
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City *</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
                placeholder="Enter your city"
              />
            </div>
            <div className="form-group">
              <label htmlFor="state">State *</label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                required
                placeholder="Enter your state"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="pinCode">PIN Code *</label>
              <input
                type="text"
                id="pinCode"
                name="pinCode"
                value={formData.pinCode}
                onChange={handleInputChange}
                required
                placeholder="Enter PIN code"
                pattern="[0-9]{6}"
              />
            </div>
            <div className="form-group">
              <label htmlFor="mobileNumber">Mobile Number *</label>
              <input
                type="tel"
                id="mobileNumber"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleInputChange}
                required
                placeholder="Enter mobile number"
                pattern="[0-9]{10}"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter email address"
              />
            </div>
            <div className="form-group">
              <label htmlFor="alternatePhone">Alternate Phone</label>
              <input
                type="tel"
                id="alternatePhone"
                name="alternatePhone"
                value={formData.alternatePhone}
                onChange={handleInputChange}
                placeholder="Enter alternate phone"
              />
            </div>
          </div>
        </div>

        {/* Professional Information Section */}
        <div className="form-section">
          <h2>Professional Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="enrollmentNumber">Bar Council Enrollment Number *</label>
              <input
                type="text"
                id="enrollmentNumber"
                name="enrollmentNumber"
                value={formData.enrollmentNumber}
                onChange={handleInputChange}
                required
                placeholder="Enter enrollment number"
              />
            </div>
            <div className="form-group">
              <label htmlFor="enrollmentDate">Enrollment Date *</label>
              <input
                type="date"
                id="enrollmentDate"
                name="enrollmentDate"
                value={formData.enrollmentDate}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="barCouncilName">Bar Council Name *</label>
              <input
                type="text"
                id="barCouncilName"
                name="barCouncilName"
                value={formData.barCouncilName}
                onChange={handleInputChange}
                required
                placeholder="e.g., Bar Council of Delhi"
              />
            </div>
            <div className="form-group">
              <label htmlFor="yearsOfExperience">Years of Experience *</label>
              <select
                id="yearsOfExperience"
                name="yearsOfExperience"
                value={formData.yearsOfExperience}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Experience</option>
                <option value="0-2">0-2 years</option>
                <option value="3-5">3-5 years</option>
                <option value="6-10">6-10 years</option>
                <option value="11-15">11-15 years</option>
                <option value="16-20">16-20 years</option>
                <option value="20+">20+ years</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="placeOfPractice">Place of Practice *</label>
              <input
                type="text"
                id="placeOfPractice"
                name="placeOfPractice"
                value={formData.placeOfPractice}
                onChange={handleInputChange}
                required
                placeholder="Enter place of practice"
              />
            </div>
            <div className="form-group">
              <label htmlFor="courtAffiliation">Court Affiliation</label>
              <input
                type="text"
                id="courtAffiliation"
                name="courtAffiliation"
                value={formData.courtAffiliation}
                onChange={handleInputChange}
                placeholder="e.g., Delhi High Court, District Court"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="designation">Current Designation</label>
              <select
                id="designation"
                name="designation"
                value={formData.designation}
                onChange={handleInputChange}
              >
                <option value="">Select Designation</option>
                <option value="advocate">Advocate</option>
                <option value="senior-advocate">Senior Advocate</option>
                <option value="junior-advocate">Junior Advocate</option>
                <option value="partner">Partner</option>
                <option value="associate">Associate</option>
                <option value="consultant">Consultant</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="firmName">Law Firm Name (if applicable)</label>
              <input
                type="text"
                id="firmName"
                name="firmName"
                value={formData.firmName}
                onChange={handleInputChange}
                placeholder="Enter law firm name"
              />
            </div>
          </div>
        </div>

        {/* Practice Areas Section */}
        <div className="form-section">
          <h2>Practice Areas & Expertise</h2>
          <div className="form-group full-width">
            <label>Areas of Practice * (Select all that apply)</label>
            <div className="checkbox-grid">
              {practiceAreaOptions.map((area) => (
                <label key={area} className="checkbox-label">
                  <input
                    type="checkbox"
                    value={area}
                    checked={formData.practiceAreas.includes(area)}
                    onChange={(e) => handleCheckboxChange(e, 'practiceAreas')}
                  />
                  {area}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group full-width">
            <label htmlFor="specializations">Specific Specializations</label>
            <textarea
              id="specializations"
              name="specializations"
              value={formData.specializations}
              onChange={handleInputChange}
              placeholder="Describe your specific areas of expertise within your practice areas"
              rows="3"
            ></textarea>
          </div>

          <div className="form-group full-width">
            <label>Languages Known (Select all that apply)</label>
            <div className="checkbox-grid">
              {languageOptions.map((language) => (
                <label key={language} className="checkbox-label">
                  <input
                    type="checkbox"
                    value={language}
                    checked={formData.languagesKnown.includes(language)}
                    onChange={(e) => handleCheckboxChange(e, 'languagesKnown')}
                  />
                  {language}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Educational Qualifications Section */}
        <div className="form-section">
          <h2>Educational Qualifications</h2>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="llbCollege">LLB College/University *</label>
              <input
                type="text"
                id="llbCollege"
                name="llbCollege"
                value={formData.llbCollege}
                onChange={handleInputChange}
                required
                placeholder="Enter LLB college name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="llbYear">LLB Completion Year *</label>
              <input
                type="number"
                id="llbYear"
                name="llbYear"
                value={formData.llbYear}
                onChange={handleInputChange}
                required
                placeholder="Enter year"
                min="1980"
                max="2025"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="llbGrade">LLB Grade/Percentage</label>
              <input
                type="text"
                id="llbGrade"
                name="llbGrade"
                value={formData.llbGrade}
                onChange={handleInputChange}
                placeholder="Enter grade or percentage"
              />
            </div>
            <div className="form-group">
              <label htmlFor="graduationDegree">Graduation Degree (if applicable)</label>
              <input
                type="text"
                id="graduationDegree"
                name="graduationDegree"
                value={formData.graduationDegree}
                onChange={handleInputChange}
                placeholder="e.g., B.A., B.Com., B.Sc."
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="graduationCollege">Graduation College/University</label>
              <input
                type="text"
                id="graduationCollege"
                name="graduationCollege"
                value={formData.graduationCollege}
                onChange={handleInputChange}
                placeholder="Enter graduation college name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="graduationYear">Graduation Year</label>
              <input
                type="number"
                id="graduationYear"
                name="graduationYear"
                value={formData.graduationYear}
                onChange={handleInputChange}
                placeholder="Enter year"
                min="1975"
                max="2025"
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label htmlFor="otherQualifications">Other Qualifications/Certifications</label>
            <textarea
              id="otherQualifications"
              name="otherQualifications"
              value={formData.otherQualifications}
              onChange={handleInputChange}
              placeholder="Enter any additional qualifications, diplomas, or certifications"
              rows="3"
            ></textarea>
          </div>
        </div>

        {/* Professional Details Section */}
        <div className="form-section">
          <h2>Professional Details</h2>
          <div className="form-group full-width">
            <label htmlFor="profileBio">Professional Bio *</label>
            <textarea
              id="profileBio"
              name="profileBio"
              value={formData.profileBio}
              onChange={handleInputChange}
              required
              placeholder="Write a comprehensive bio highlighting your experience, achievements, and expertise (minimum 100 words)"
              rows="5"
            ></textarea>
          </div>

          <div className="form-group full-width">
            <label htmlFor="notableCases">Notable Cases/Achievements</label>
            <textarea
              id="notableCases"
              name="notableCases"
              value={formData.notableCases}
              onChange={handleInputChange}
              placeholder="Describe significant cases handled, awards, or professional achievements"
              rows="4"
            ></textarea>
          </div>

          <div className="form-group full-width">
            <label htmlFor="publications">Publications/Articles</label>
            <textarea
              id="publications"
              name="publications"
              value={formData.publications}
              onChange={handleInputChange}
              placeholder="List any legal articles, papers, or books you have published"
              rows="3"
            ></textarea>
          </div>
        </div>

        {/* Service Information Section */}
        <div className="form-section">
          <h2>Service Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="consultationFee">Consultation Fee (₹)</label>
              <input
                type="number"
                id="consultationFee"
                name="consultationFee"
                value={formData.consultationFee}
                onChange={handleInputChange}
                placeholder="Enter consultation fee"
                min="0"
              />
            </div>
            <div className="form-group">
              <label htmlFor="availableHours">Available Hours</label>
              <select
                id="availableHours"
                name="availableHours"
                value={formData.availableHours}
                onChange={handleInputChange}
              >
                <option value="">Select Hours</option>
                <option value="9am-5pm">9 AM - 5 PM</option>
                <option value="10am-6pm">10 AM - 6 PM</option>
                <option value="9am-9pm">9 AM - 9 PM</option>
                <option value="flexible">Flexible Hours</option>
                <option value="by-appointment">By Appointment Only</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="checkbox-label service-checkbox">
                <input
                  type="checkbox"
                  name="emergencyConsultation"
                  checked={formData.emergencyConsultation}
                  onChange={handleInputChange}
                />
                Available for Emergency Consultation
              </label>
            </div>
            <div className="form-group">
              <label className="checkbox-label service-checkbox">
                <input
                  type="checkbox"
                  name="onlineConsultation"
                  checked={formData.onlineConsultation}
                  onChange={handleInputChange}
                />
                Provide Online Consultation
              </label>
            </div>
          </div>
        </div>

        {/* Document Upload Section */}
        <div className="form-section">
          <h2>Document Upload</h2>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="resume">Resume/CV</label>
              <input
                type="file"
                id="resume"
                name="resume"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx"
                className="file-input"
              />
              <small>Upload PDF, DOC, or DOCX file (Max 5MB)</small>
            </div>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="form-section">
          <div className="terms-section">
            <label className="checkbox-label terms-checkbox">
              <input
                type="checkbox"
                required
              />
              I agree to the <a href="/terms" target="_blank">Terms and Conditions</a> and <a href="/privacy" target="_blank">Privacy Policy</a> of Wakil.com
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <div className="form-submit">
          <button type="submit" className="submit-btn">
            Register as Lawyer
          </button>
        </div>
      </form>
    </div>
  );
};

export default LawyerRegistrationForm;