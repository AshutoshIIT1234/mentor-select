import Head from 'next/head';
import MentorForm from '../components/MentorForm';

export default function Home() {
  return (
    <>
      <Head>
        <title>Mentor Assignment System - Nextute</title>
        <meta name="description" content="Register as a mentor and select your chapters" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex items-center justify-center p-4 bg-background relative">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm -z-10" />
        
        <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl hover:shadow-glow-lg transition-shadow duration-300 p-8 md:p-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold logo-text mb-2">
              Nextute Mentor Registration
            </h1>
            <p className="text-gray-600">Join our team of expert mentors</p>
            <div className="mt-4">
              <a href="/login" className="text-nextute-teal font-semibold hover:underline">
                Already registered? Login here →
              </a>
            </div>
          </div>

          <MentorForm />
        </div>
      </div>
    </>
  );
}
