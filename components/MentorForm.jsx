import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';

const EXAM_SUBJECTS = {
  JEE: ['JEE Physics', 'JEE Chemistry', 'JEE Mathematics'],
  NEET: ['NEET Physics', 'NEET Chemistry', 'NEET Biology']
};

export default function MentorForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    college: '',
    email: '',
    contact: '',
    exam: '',
    subject: ''
  });
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateContact = (contact) => {
    const contactRegex = /^[0-9]{10}$/;
    return contactRegex.test(contact);
  };

  const handleNext = async () => {
    if (step === 1) {
      // Check if all fields are filled
      if (!formData.name || !formData.college || !formData.email || !formData.contact) {
        setError('Please fill all fields');
        return;
      }
      
      // Validate email format
      if (!validateEmail(formData.email)) {
        setError('Please enter a valid email address (e.g., example@email.com)');
        return;
      }
      
      // Validate contact number (must be 10 digits)
      if (!validateContact(formData.contact)) {
        setError('Contact number must be exactly 10 digits');
        return;
      }

      // Check for duplicate email/contact
      setChecking(true);
      setError('');
      try {
        const checkRes = await fetch('/api/check-duplicate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            contact: formData.contact
          })
        });

        const checkData = await checkRes.json();

        if (!checkRes.ok) {
          setError(checkData.message);
          setChecking(false);
          return;
        }
      } catch (err) {
        setError('Network error. Please try again.');
        setChecking(false);
        return;
      }
      setChecking(false);
    }
    
    if (step === 2 && !formData.exam) {
      setError('Please select an exam');
      return;
    }
    
    setError('');
    setStep(step + 1);
  };

  const handleSubjectSelect = (subject) => {
    const updatedData = { ...formData, subject };
    
    // Save to session storage and redirect to chapter selection page
    sessionStorage.setItem('mentorFormData', JSON.stringify(updatedData));
    router.push('/select-chapters');
  };

  const progress = (step / 3) * 100;

  return (
    <div className="w-full max-w-2xl">
      <div className="mb-8">
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full progress-nextute"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <p className="text-sm text-gray-500 mt-2">Step {step} of 3</p>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl"
        >
          {error}
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold mb-6">Mentor Information</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Mentor Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-nextute-teal focus:outline-none focus:shadow-glow transition-all duration-200"
              />
              <input
                type="text"
                placeholder="College Name"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-nextute-teal focus:outline-none focus:shadow-glow transition-all duration-200"
              />
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Email (e.g., name@email.com)"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value.toLowerCase().trim() })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-nextute-teal focus:outline-none focus:shadow-glow transition-all duration-200"
                  />
                  {formData.email && !validateEmail(formData.email) && (
                    <p className="text-xs text-red-500 mt-1">Invalid email format</p>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="tel"
                    placeholder="Contact Number (10 digits)"
                    value={formData.contact}
                    onChange={(e) => {
                      // Only allow numbers
                      const value = e.target.value.replace(/\D/g, '');
                      // Limit to 10 digits
                      if (value.length <= 10) {
                        setFormData({ ...formData, contact: value });
                      }
                    }}
                    maxLength="10"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-nextute-teal focus:outline-none focus:shadow-glow transition-all duration-200"
                  />
                  {formData.contact && formData.contact.length > 0 && formData.contact.length < 10 && (
                    <p className="text-xs text-red-500 mt-1">{10 - formData.contact.length} more digits needed</p>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={handleNext}
              disabled={checking}
              className="mt-6 w-full py-3 btn-nextute text-white rounded-2xl font-semibold hover:shadow-glow-lg hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {checking ? 'Checking...' : 'Next'}
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold mb-6">Select Exam</h2>
            <div className="grid grid-cols-2 gap-4">
              {['JEE', 'NEET'].map((exam) => (
                <motion.button
                  key={exam}
                  onClick={() => {
                    setFormData({ ...formData, exam, subject: '' });
                    setError('');
                    setStep(3);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-8 rounded-2xl border-2 font-bold text-xl transition-all duration-200 ${
                    formData.exam === exam
                      ? 'border-nextute-teal bg-nextute-teal/10 text-nextute-teal shadow-glow'
                      : 'border-gray-200 hover:border-nextute-teal hover:shadow-glow'
                  }`}
                >
                  {exam}
                </motion.button>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              className="mt-6 w-full py-3 border-2 border-gray-300 text-gray-700 rounded-2xl font-semibold hover:bg-gray-50 transition-all"
            >
              ← Back
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold mb-6">Select Subject</h2>
            <div className="grid grid-cols-1 gap-3">
              {EXAM_SUBJECTS[formData.exam]?.map((subject) => (
                <motion.button
                  key={subject}
                  onClick={() => handleSubjectSelect(subject)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-5 rounded-2xl border-2 border-gray-200 hover:border-nextute-teal hover:shadow-glow font-semibold text-lg transition-all duration-200"
                >
                  {subject}
                </motion.button>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="mt-6 w-full py-3 border-2 border-gray-300 text-gray-700 rounded-2xl font-semibold hover:bg-gray-50 transition-all"
            >
              ← Back
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
