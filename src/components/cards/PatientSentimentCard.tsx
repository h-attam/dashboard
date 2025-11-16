const PatientSentimentCard = () => {
  const percentage = 91
  const angle = (percentage / 100) * 180
  const endX = 20 + 80 * (1 - Math.cos((angle * Math.PI) / 180))
  const endY = 80 - 80 * Math.sin((angle * Math.PI) / 180)

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Patient Sentiment</h3>
      <div className="flex flex-col items-center justify-center">
        <div className="relative w-48 h-24 mb-4">
          <svg className="w-full h-40" viewBox="0 0 200 100">
            <path
              d="M 20 80 A 80 80 0 0 1 180 80"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <path
              d={`M 20 80 A 80 80 0 ${angle > 90 ? 1 : 0} 1 ${endX} ${endY}`}
              fill="none"
              stroke="#10b981"
              strokeWidth="20"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-4xl mt-10">😊</div>
          </div>
        </div>
        <div className="text-2xl font-bold text-gray-900 mt-9">Superb!</div>
        <p className="text-sm text-gray-600 text-center mt-11">
          {percentage}% of patients satisfied with their visit.
        </p>
      </div>
    </div>
  )
}

export default PatientSentimentCard

