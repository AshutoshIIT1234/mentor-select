import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const router = useRouter();
  const [mentor, setMentor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMentorData();
  }, []);

  const fetchMentorData = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const res = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        const data = await res.json();
        setMentor(data);
      } else {
        localStorage.removeItem('token');
        localStorage.removeItem('mentor');
        router.push('/login');
      }
    } catch (err) {
      console.error('Error fetching mentor data:', err);
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('mentor');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-nextute-teal border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!mentor) return null;

  return (
    <>
      <Head>
        <title>Dashboard - {mentor.name}</title>
      </Head>

      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mb-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold logo-text mb-2">
                  Welcome, {mentor.name}!
                </h1>
                <p className="text-gray-600">Mentor Dashboard</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 border-2 border-red-300 text-red-600 rounded-2xl font-semibold hover:bg-red-50 transition-all"
              >
                Logout
              </button>
            </div>

            {/* Mentor Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-background rounded-2xl">
                <p className="text-sm text-gray-600">College</p>
                <p className="font-semibold text-text">{mentor.college}</p>
              </div>
              <div className="p-4 bg-background rounded-2xl">
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold text-text">{mentor.email}</p>
              </div>
              <div className="p-4 bg-background rounded-2xl">
                <p className="text-sm text-gray-600">Contact</p>
                <p className="font-semibold text-text">{mentor.contact}</p>
              </div>
              <div className="p-4 bg-background rounded-2xl">
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold text-text capitalize">{mentor.status}</p>
              </div>
            </div>
          </div>

          {/* Exam & Subject */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mb-6">
            <h2 className="text-2xl font-bold mb-4">Your Assignment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-nextute-teal/5 border-2 border-nextute-teal rounded-2xl">
                <p className="text-sm text-gray-600">Exam</p>
                <p className="font-bold text-2xl text-nextute-teal">{mentor.exam}</p>
              </div>
              <div className="p-4 bg-nextute-teal/5 border-2 border-nextute-teal rounded-2xl">
                <p className="text-sm text-gray-600">Subject</p>
                <p className="font-bold text-2xl text-nextute-teal">{mentor.subject}</p>
              </div>
            </div>
          </div>

          {/* Assigned Chapters */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-4">Your Assigned Chapters</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {mentor.selectedChapters && mentor.selectedChapters.map((chapter, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 bg-nextute-teal/10 border-2 border-nextute-teal rounded-2xl"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-nextute-teal text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-text">{chapter}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
