const keywords = [
  { keyword: 'dermatology', position: 6721 },
  { keyword: 'botox', position: 4320 },
  { keyword: 'skin care', position: 3850 },
  { keyword: 'dermatologist near me', position: 3200 },
  { keyword: 'acne treatment', position: 2850 },
  { keyword: 'cosmetic dermatology', position: 2450 },
]

const SearchPositionCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Search Position Increases</h3>
      <div className="space-y-3">
        {keywords.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
            <span className="text-sm text-gray-700">{item.keyword}</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-900">{item.position.toLocaleString()}</span>
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SearchPositionCard

