import { useState } from 'react';
import Head from 'next/head';

export default function Admin() {
  const [loading, setLoading] = useState(false);
  const [initLoading, setInitLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [stats, setStats] = useState(null);

  const resetDatabase = async () => {
    setResetLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/reset-db', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        setMessage(`✅ ${data.message}. Now click "2. Seed Database with Chapters"`);
      } else {
        setMessage(`❌ Error: ${data.message}`);
      }
    } catch (err) {
      setMessage(`❌ Network error: ${err.message}`);
    } finally {
      setResetLoading(false);
    }
  };

  const initDatabase = async () => {
    setInitLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/init-db', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        setMessage(`✅ Database initialized! Tables created: ${data.tables.join(', ')}`);
      } else {
        setMessage(`❌ Error: ${data.message}`);
      }
    } catch (err) {
      setMessage(`❌ Network error: ${err.message}`);
    } finally {
      setInitLoading(false);
    }
  };

  const seedDatabase = async () => {
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/seed-chapters', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        setMessage(`✅ Success! ${data.count} chapters seeded.`);
        fetchStats();
      } else {
        setMessage(`❌ Error: ${data.message}`);
      }
    } catch (err) {
      setMessage(`❌ Network error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  return (
    <>
      <Head>
        <title>Admin - Mentor System</title>
      </Head>

      <div className="min-h-screen bg-background p-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl hover:shadow-glow-lg transition-shadow duration-300 p-8">
            <h1 className="text-3xl font-bold logo-text mb-6">
              Admin Panel
            </h1>

            <div className="space-y-4">
              <div className="p-6 bg-red-50 rounded-2xl border-2 border-red-200">
                <h2 className="text-xl font-semibold mb-3 text-text">⚠️ Step 0: Reset Database (If Needed)</h2>
                <p className="text-gray-600 mb-4">
                  If you're getting errors, click here to drop old tables and start fresh.
                </p>
                <button
                  onClick={resetDatabase}
                  disabled={resetLoading}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-semibold hover:shadow-lg transition-all"
                >
                  {resetLoading ? 'Resetting...' : '0. Reset Database (Clean Start)'}
                </button>
              </div>

              <div className="p-6 bg-blue-50 rounded-2xl border-2 border-blue-200">
                <h2 className="text-xl font-semibold mb-3 text-text">Step 1: Initialize Database</h2>
                <p className="text-gray-600 mb-4">
                  First time setup: Create the database tables (mentors and chapters).
                </p>
                <button
                  onClick={initDatabase}
                  disabled={initLoading}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold hover:shadow-lg transition-all"
                >
                  {initLoading ? 'Initializing...' : '1. Initialize Database Tables'}
                </button>
              </div>

              <div className="p-6 bg-background rounded-2xl border border-gray-200">
                <h2 className="text-xl font-semibold mb-3 text-text">Step 2: Seed Chapters</h2>
                <p className="text-gray-600 mb-4">
                  After initialization, seed the database with all chapters for Physics, Chemistry, Mathematics, and Biology.
                </p>
                <button
                  onClick={seedDatabase}
                  disabled={loading}
                  className="w-full py-3 btn-nextute text-white rounded-2xl font-semibold hover:shadow-glow-lg hover:scale-[1.02]"
                >
                  {loading ? 'Seeding...' : '2. Seed Database with Chapters'}
                </button>
              </div>

              {message && (
                <div className={`p-4 rounded-2xl font-medium ${message.includes('✅') ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                  {message}
                </div>
              )}

              {stats && (
                <div className="p-6 bg-nextute-teal/5 rounded-2xl border-2 border-nextute-teal shadow-glow">
                  <h2 className="text-xl font-semibold mb-3">Database Stats</h2>
                  <div className="space-y-2">
                    <p><strong>Total Chapters:</strong> {stats.totalChapters}</p>
                    <p><strong>Available:</strong> {stats.availableChapters}</p>
                    <p><strong>Assigned:</strong> {stats.assignedChapters}</p>
                    <p><strong>Total Mentors:</strong> {stats.totalMentors}</p>
                  </div>
                </div>
              )}

              <div className="pt-4">
                <a
                  href="/"
                  className="text-nextute-teal hover:underline font-semibold"
                >
                  ← Back to Registration
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
