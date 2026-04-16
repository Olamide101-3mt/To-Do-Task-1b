import React, { useState, useEffect } from 'react';

const ProfileCard = () => {
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Heartbeat: Updates the epoch time every 100ms
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 100);

    return () => clearInterval(timer); // Cleanup to prevent memory leaks
  }, []);

  const hobbies = ["Coding", "Teaching Mathematics", "Watching Arsenal FC"];
  const dislikes = ["Messy Code", "Traffic Jams", "Poor Documentation"];

  return (
    <article 
      data-testid="test-profile-card"
      className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 p-6 md:p-8 transition-all hover:shadow-2xl"
    >
      {/* Header Section */}
      <header className="flex flex-col md:flex-row items-center gap-6 mb-8">
        <figure className="relative">
          <img 
            src="https://via.placeholder.com/150" 
            alt="Profile picture of Olamide"
            data-testid="test-user-avatar"
            className="w-32 h-32 rounded-full object-cover border-4 border-indigo-600 p-1"
          />
        </figure>
        
        <div className="text-center md:text-left">
          <h2 
            data-testid="test-user-name" 
            className="text-2xl font-bold text-slate-800"
          >
            Olamide
          </h2>
          <p 
            data-testid="test-user-bio"
            className="text-slate-600 mt-2 leading-relaxed"
          >
            Aspiring MERN stack developer and educator. Passionate about building accessible web experiences.
          </p>
        </div>
      </header>

      {/* Dynamic Time Section */}
      <section className="bg-slate-50 rounded-lg p-4 mb-8 text-center">
        <h3 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-1">
          Current Epoch Time (ms)
        </h3>
        <div 
          data-testid="test-user-time" 
          aria-live="polite"
          className="font-mono text-xl text-indigo-600 font-bold"
        >
          {currentTime}
        </div>
      </section>

      {/* Lists Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <section data-testid="test-user-hobbies">
          <h3 className="font-bold text-slate-800 mb-3 border-b-2 border-indigo-100 pb-1">Hobbies</h3>
          <ul className="space-y-2">
            {hobbies.map((hobby, index) => (
              <li key={index} className="text-slate-600 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
                {hobby}
              </li>
            ))}
          </ul>
        </section>

        <section data-testid="test-user-dislikes">
          <h3 className="font-bold text-slate-800 mb-3 border-b-2 border-rose-100 pb-1">Dislikes</h3>
          <ul className="space-y-2">
            {dislikes.map((item, index) => (
              <li key={index} className="text-slate-600 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-rose-400 rounded-full"></span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Social Links */}
      <nav 
        data-testid="test-user-social-links"
        className="flex justify-center gap-4 border-t border-slate-100 pt-6"
      >
        {['Twitter', 'LinkedIn', 'GitHub'].map((platform) => (
          <a
            key={platform}
            href={`https://${platform.toLowerCase()}.com`}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`test-user-social-${platform.toLowerCase()}`}
            className="px-4 py-2 bg-slate-100 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors duration-200 text-sm font-medium text-slate-700 focus:ring-4 focus:ring-indigo-300 outline-none"
          >
            {platform}
          </a>
        ))}
      </nav>
    </article>
  );
};

export default ProfileCard;