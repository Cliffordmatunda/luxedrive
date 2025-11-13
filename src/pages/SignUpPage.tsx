import React from 'react';

// This "export default" is the line that fixes your error
export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white">
      <h1 className="text-5xl font-bold mb-8">Create Your Account</h1>
      <p className="text-xl text-gray-300">This is the Sign Up page.</p>
      {/* You will add your sign-up form here later */}
    </div>
  );
}

