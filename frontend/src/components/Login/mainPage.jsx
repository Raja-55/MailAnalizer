import React, { useState } from 'react';
const EmailAnalyzerUI = () => {
  const[active,setActive]=useState('OpenAI key');
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      {/* Main Card Container */}
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-10 flex flex-col items-center">
        
        {/* Header Section */}
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Email Analyzer</h1>
          <p className="text-slate-500 text-lg">Classify your emails with AI</p>
        </header>

        {/* Google Sign In Button */}
        <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors mb-6">
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          <span className="font-semibold text-slate-800 cursor-pointer">Sign in with Google</span>
        </button>

        {/* Separator */}
        <div className="w-full flex items-center mb-6">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="px-3 text-slate-400 text-sm whitespace-nowrap">Then add your AI API key</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        {/* API Selection Tabs */}

      <div className="w-full flex gap-2 mb-4">
        <button
          className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium cursor-pointer"
          onClick={() => setActive("OpenAI key")}
          style={{
            backgroundColor: active === "OpenAI key" ? "blue" : "gray"
          }}
        >
          OpenAI key
        </button>

        <button
          className="flex-1 bg-white border border-slate-200 text-white py-3 rounded-lg font-medium hover:bg-slate-50 cursor-pointer "
          onClick={() => setActive("Google Gemini key")}
          style={{
            backgroundColor: active === "Google Gemini key" ? "blue" : "gray",
            padding: "10px"
          }}
        >
          Google Gemini key
        </button>
      </div>


        {/* Input Field */}
        <div className="w-full mb-6">
          <input 
            type="text" 
            placeholder="Enter your OpenAI API key..." 
            className="w-full px-4 py-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-600"
          />
        </div>

        {/* Action Button */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/30 transition-all mb-8 cursor-pointer">
          Save Key & Continue
        </button>

        {/* Footer Disclaimer */}
        <p className="text-slate-400 text-sm text-center">
          Your <span className="uppercase">API</span> key is stored locally and never sent to our servers.
        </p>

      </div>
    </div>
  );
};

export default EmailAnalyzerUI;