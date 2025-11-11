import React from 'react';
import Header from './components/Header';
import ImageStudio from './components/ImageStudio';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <ImageStudio />
      </main>
      <footer className="text-center py-4 text-xs text-slate-400">
        <p>Powered by <a href="https://fiverr.com/mdkaziashik" target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:underline">mdkaziashik</a></p>
      </footer>
    </div>
  );
};

export default App;