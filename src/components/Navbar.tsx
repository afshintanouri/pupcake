import React from 'react';

interface NavbarProps {
  activePage: 'home' | 'blog';
  onScrollTo: (id: string) => void;
  onOpenBlog: () => void;
  onGoHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onScrollTo,
  onOpenBlog,
  onGoHome,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EADBCC]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single text element in display face) */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2C2723] font-display whitespace-nowrap shrink-0 hover:text-[#A2672E] transition-colors flex items-center gap-2"
        >
          <span className="w-8 h-8 rounded-full bg-[#E8D8C3] text-[#A2672E] flex items-center justify-center text-sm shadow-2xs">
            🐾
          </span>
          Pupcake Adelaide
        </a>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-stone-600">
          <button
            type="button"
            onClick={() => onScrollTo('customizer')}
            className="hover:text-[#2C2723] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cake Studio
          </button>
          <button
            type="button"
            onClick={() => onScrollTo('signature')}
            className="hover:text-[#2C2723] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Signatures
          </button>
          <button
            type="button"
            onClick={() => onScrollTo('story')}
            className="hover:text-[#2C2723] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => onScrollTo('faq')}
            className="hover:text-[#2C2723] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            FAQ
          </button>
          <button
            type="button"
            onClick={onOpenBlog}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'blog'
                ? 'text-[#A2672E] underline underline-offset-8 decoration-2'
                : 'hover:text-[#2C2723]'
            }`}
          >
            Blog
          </button>
        </nav>

        {/* Zone 3: Mobile Blog shortcut + Primary Action */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenBlog}
            className={`md:hidden text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'blog' ? 'text-[#A2672E] underline underline-offset-4' : 'text-stone-700'
            }`}
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => onScrollTo('customizer')}
            className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#A2672E] hover:bg-[#8D5724] rounded-full transition-all shadow-xs hover:shadow whitespace-nowrap shrink-0 cursor-pointer"
          >
            Design a Cake
          </button>
        </div>
      </div>
    </header>
  );
};
