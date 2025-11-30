import BentoGallery from './components/BentoGallery';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-8 tracking-tight">
          Tailwind33
        </h1>

        <div className="mt-8 max-w-2xl mx-auto space-y-2">
          <a
            href="https://www.yachtdatabase.com/en/review.jsp?id=Tailwind+33"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-3 text-sm text-foreground bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-150 text-left group"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">Yacht Database - Tailwind 33 Review</span>
              <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
          </a>
          <a
            href="https://www.batsidan.com/batar/view.php?id=1621"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-3 text-sm text-foreground bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-150 text-left group"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">Båtsidan - Tailwind 33</span>
              <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
          </a>
          <a
            href="/Tailwind 33.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-3 text-sm text-foreground bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-150 text-left group"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">Tailwind 33 - Specifikationer</span>
              <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
          </a>
          <a
            href="/Volvo penta torrsättning .pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-3 text-sm text-foreground bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-150 text-left group"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">Volvo Penta Torrsättning</span>
              <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
          </a>
          <a
            href="/Tågtabell Tailwind.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-3 text-sm text-foreground bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-150 text-left group"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">Tågtabell Tailwind</span>
              <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <BentoGallery />
      </section>
    </div>
  );
}
