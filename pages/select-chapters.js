import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';

export default function SelectChapters() {
  const router = useRouter();
  const [formData, setFormData] = useState(null);
  const [availableChapters, setAvailableChapters] = useState([]);
  const [selectedChapters, setSelectedChapters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showReview, setShowReview] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Get form data from session storage
    const savedData = sessionStorage.getItem('mentorFormData');
    if (!savedData) {
      router.push('/');
      return;
    }
    
    const data = JSON.parse(savedData);
    setFormData(data);
    fetchChapters(data.subject);
  }, []);

  const fetchChapters = async (subject) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/chapters?subject=${subject}`);
      const data = await res.json();
      setAvailableChapters(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load chapters');
      setAvailableChapters([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChapterToggle = (chapter) => {
    const isSelected = selectedChapters.includes(chapter);
    if (isSelected) {
      setSelectedChapters(selectedChapters.filter(c => c !== chapter));
    } else if (selectedChapters.length < 2) {
      setSelectedChapters([...selectedChapters, chapter]);
    }
  };

  const handleReview = () => {
    if (selectedChapters.length === 0) {
      setError('Please select at least one chapter');
      return;
    }
    setError('');
    setShowReview(true);
  };

  const handleSubmit = async () => {
    if (selectedChapters.length === 0) {
      setError('Please select at least one chapter');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          selectedChapters
        })
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        sessionStorage.removeItem('mentorFormData');
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!formData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-nextute-teal border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <>
        <Head>
          <title>Success - Nextute</title>
        </Head>
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center"
          >
            <div className="w-20 h-20 header-nextute rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-4 text-text">Registration Successful!</h2>
            <p className="text-gray-600 mb-6">Thank you, {formData.name}. Your chapters have been assigned.</p>
            <p className="text-sm text-gray-500 mb-6">Use your email ({formData.email}) to login to your dashboard.</p>
            <button
              onClick={() => router.push('/login')}
              className="w-full py-3 btn-nextute text-white rounded-2xl font-semibold hover:shadow-glow-lg hover:scale-[1.02] transition-all"
            >
              Go to Login
            </button>
          </motion.div>
        </div>
      </>
    );
  }

  if (showReview) {
    return (
      <>
        <Head>
          <title>Review Your Response - Nextute</title>
        </Head>
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8"
          >
            <h2 className="text-3xl font-bold mb-6 text-center logo-text">Review Your Response</h2>
            <p className="text-gray-600 mb-6 text-center">Please review your information before final submission</p>
            
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl"
              >
                {error}
              </motion.div>
            )}
            
            {/* Review Section */}
            <div className="text-left space-y-4">
              <div className="p-4 bg-background rounded-2xl border border-gray-200">
                <p className="text-sm text-gray-600">Mentor Name</p>
                <p className="font-semibold text-text">{formData.name}</p>
              </div>
              <div className="p-4 bg-background rounded-2xl border border-gray-200">
                <p className="text-sm text-gray-600">College</p>
                <p className="font-semibold text-text">{formData.college}</p>
              </div>
              <div className="p-4 bg-background rounded-2xl border border-gray-200">
                <p className="text-sm text-gray-600">Contact</p>
                <p className="font-semibold text-text">{formData.contact}</p>
              </div>
              <div className="p-4 bg-background rounded-2xl border border-gray-200">
                <p className="text-sm text-gray-600">Exam</p>
                <p className="font-semibold text-text">{formData.exam}</p>
              </div>
              <div className="p-4 bg-background rounded-2xl border border-gray-200">
                <p className="text-sm text-gray-600">Subject</p>
                <p className="font-semibold text-text">{formData.subject}</p>
              </div>
              <div className="p-4 bg-nextute-teal/5 border-2 border-nextute-teal rounded-2xl">
                <p className="text-sm text-gray-600 mb-3">Selected Chapters</p>
                <div className="space-y-2">
                  {selectedChapters.map((chapter, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-nextute-teal font-medium">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {chapter}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowReview(false)}
                className="flex-1 py-3 px-6 border-2 border-nextute-teal text-nextute-teal rounded-2xl font-semibold hover:bg-nextute-teal hover:text-white hover:shadow-glow transition-all duration-300"
              >
                Edit Your Response
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 py-3 px-6 btn-nextute text-white rounded-2xl font-semibold hover:shadow-glow-lg hover:scale-[1.02]"
              >
                {loading ? 'Submitting...' : 'Submit Your Response'}
              </button>
            </div>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Select Chapters - Nextute</title>
      </Head>

      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mb-6">
            <h1 className="text-3xl md:text-4xl font-bold logo-text mb-4">Select Chapters</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="p-4 bg-background rounded-2xl">
                <p className="text-sm text-gray-600">Mentor</p>
                <p className="font-semibold text-text">{formData.name}</p>
              </div>
              <div className="p-4 bg-background rounded-2xl">
                <p className="text-sm text-gray-600">Exam</p>
                <p className="font-semibold text-text">{formData.exam}</p>
              </div>
              <div className="p-4 bg-background rounded-2xl">
                <p className="text-sm text-gray-600">Subject</p>
                <p className="font-semibold text-text">{formData.subject}</p>
              </div>
            </div>

            <div className="p-4 bg-nextute-teal/5 border-2 border-nextute-teal rounded-2xl">
              <p className="text-sm text-gray-600 mb-2">
                Choose exactly 2 chapters ({selectedChapters.length}/2 selected)
              </p>
              {selectedChapters.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedChapters.map((chapter, idx) => (
                    <span key={idx} className="px-3 py-1 bg-nextute-teal text-white rounded-full text-sm font-medium">
                      {chapter}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl"
            >
              {error}
            </motion.div>
          )}

          {/* Chapters Grid */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-16 h-16 border-4 border-nextute-teal border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-gray-500">Loading chapters...</p>
              </div>
            ) : availableChapters.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-500 text-lg">No chapters available</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-6 text-text">Available Chapters</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {availableChapters.map((ch, index) => {
                    const isSelected = selectedChapters.includes(ch.chapter);
                    const isAssigned = ch.isAssigned;
                    const isDisabled = isAssigned || (!isSelected && selectedChapters.length >= 2);

                    return (
                      <motion.button
                        key={ch._id || index}
                        onClick={() => !isDisabled && handleChapterToggle(ch.chapter)}
                        disabled={isDisabled}
                        whileHover={!isDisabled ? { scale: 1.02 } : {}}
                        whileTap={!isDisabled ? { scale: 0.98 } : {}}
                        className={`p-5 rounded-2xl border-2 text-left font-medium transition-all duration-200 relative ${
                          isSelected
                            ? 'border-nextute-teal bg-nextute-teal/10 text-nextute-teal shadow-glow'
                            : isAssigned
                            ? 'border-red-200 bg-red-50 text-gray-400 cursor-not-allowed'
                            : isDisabled
                            ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                            : 'border-gray-200 hover:border-nextute-teal hover:shadow-glow bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="flex-1">{ch.chapter}</span>
                          {isSelected && (
                            <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                          {isAssigned && !isSelected && (
                            <svg className="w-6 h-6 flex-shrink-0 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        {isAssigned && !isSelected && (
                          <span className="text-xs text-red-500 mt-1 block">Already Assigned</span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => router.push('/')}
                    className="flex-1 py-3 px-6 border-2 border-gray-300 text-text rounded-2xl font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => {
                      if (selectedChapters.length === 0) {
                        setError('Please select at least one chapter');
                        return;
                      }
                      setError('');
                      setShowReview(true);
                    }}
                    disabled={selectedChapters.length === 0}
                    className="flex-1 py-3 px-6 btn-nextute text-white rounded-2xl font-semibold hover:shadow-glow-lg hover:scale-[1.02]"
                  >
                    Review Your Response ({selectedChapters.length} selected)
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
