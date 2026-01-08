export const ColourfulBlurBackground = () => (
  <>
    <div className="absolute top-0 -left-4 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-[128px] opacity-30 animate-blob"></div>
    <div className="absolute top-0 -right-4 w-96 h-96 bg-accentHover rounded-full mix-blend-multiply filter blur-[128px] opacity-30 animate-blob [animation-delay:2s]"></div>
    <div className="absolute -bottom-8 left-1/4 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-30 animate-blob [animation-delay:4s]"></div>
  </>
);
