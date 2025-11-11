import React from 'react';

const ImageEditAutoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M14.06 9.94 12 9l-2.06.94L9 7l.94-2.06L12 4l2.06.94L15 7l-.94 2.94ZM5.64 18.36 9 15l3.36 3.36L15 15l3.36 3.36L21 15.72V21H3v-5.28l2.64-2.64Z" />
        <path fillRule="evenodd" d="M12 2a.75.75 0 0 1 .75.75v3.545l.39.735 1.512 2.84a.75.75 0 0 1-1.302.69l-1.512-2.84a.75.75 0 0 1-.001-.001L12 9.228l-.839 1.574a.75.75 0 0 1-1.302-.69l1.512-2.84.39-.735V2.75A.75.75 0 0 1 12 2ZM3 3.75A2.75 2.75 0 0 0 .25 6.5v11A2.75 2.75 0 0 0 3 20.25h18A2.75 2.75 0 0 0 23.75 17.5v-11A2.75 2.75 0 0 0 21 3.75H3Zm0 1.5h18a1.25 1.25 0 0 1 1.25 1.25v11a1.25 1.25 0 0 1-1.25 1.25H3A1.25 1.25 0 0 1 1.75 17.5v-11A1.25 1.25 0 0 1 3 5.25Z" clipRule="evenodd" />
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 text-center border-b border-white/10">
      <div className="flex items-center justify-center gap-4">
        <ImageEditAutoIcon className="w-12 h-12 text-yellow-300" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-yellow-300 to-orange-400 text-transparent bg-clip-text">
          KAZI WEB AGENCY
        </h1>
      </div>
      <p className="mt-2 text-lg text-slate-300">
        if you want to grow your business contact us mdkaziashik
      </p>
    </header>
  );
};

export default Header;