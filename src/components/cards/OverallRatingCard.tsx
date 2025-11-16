import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const ratingData = [
  { month: 'jan', rating: 3.2 },
  { month: 'feb', rating: 3.3 },
  { month: 'mar', rating: 3.4 },
  { month: 'apr', rating: 3.5 },
  { month: 'may', rating: 3.5 },
  { month: 'jun', rating: 3.6 },
  { month: 'jul', rating: 3.6 },
  { month: 'aug', rating: 3.7 },
  { month: 'sep', rating: 3.8 },
  { month: 'oct', rating: 3.9 },
  { month: 'nov', rating: 3.9 },
  { month: 'dec', rating: 4.0 },
]

const OverallRatingCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Overall Rating</h3>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-3xl font-bold text-gray-900">4.0</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-6 h-6 ${star <= 4 ? 'text-yellow-400' : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>
      <p className="text-sm text-green-600 mb-4">+0.5 points from last month</p>
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={ratingData}>
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis domain={[3, 4.5]} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="rating" stroke="#3b82f6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default OverallRatingCard

