const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-50">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
            <span className="text-white font-bold text-lg">V</span>
          </div>
          <nav className="flex gap-6">
            <a href="#" className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-2">
              Overview
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 pb-2">
              Patient Leads
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 pb-2">
              Web Presence
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 pb-2">
              Reputation
            </a>
          </nav>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl hover:bg-blue-700">
          +
        </button>
        <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
        <div className="flex items-center gap-3">
          <span className="text-gray-700 font-medium">Dr. Katie Coleman</span>
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
            <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

