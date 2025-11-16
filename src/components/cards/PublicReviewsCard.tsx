import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const reviewData = [
  { month: 'jan', reviews: 280, sincePatientPop: 0 },
  { month: 'feb', reviews: 295, sincePatientPop: 0 },
  { month: 'mar', reviews: 310, sincePatientPop: 0 },
  { month: 'apr', reviews: 325, sincePatientPop: 0 },
  { month: 'may', reviews: 340, sincePatientPop: 0 },
  { month: 'jun', reviews: 355, sincePatientPop: 0 },
  { month: 'jul', reviews: 0, sincePatientPop: 420 },
  { month: 'aug', reviews: 0, sincePatientPop: 450 },
  { month: 'sep', reviews: 0, sincePatientPop: 480 },
  { month: 'oct', reviews: 0, sincePatientPop: 510 },
  { month: 'nov', reviews: 0, sincePatientPop: 540 },
  { month: 'dec', reviews: 0, sincePatientPop: 570 },
]

const PublicReviewsCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Public Reviews</h3>
        <div className="flex items-center gap-2">
          <select className="text-sm border border-gray-300 rounded px-2 py-1">
            <option>1 year</option>
          </select>
        </div>
      </div>
      <div className="mb-4">
        <div className="text-3xl font-bold text-gray-900 mb-1">3,431</div>
        <p className="text-sm text-green-600">+1,725 Since PatientPop</p>
      </div>
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-400"></div>
          <span className="text-xs text-gray-600">Reviews</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-xs text-gray-600">Since PatientPop</span>
        </div>
      </div>
      <div className="h-48 relative">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={reviewData}>
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="reviews" fill="#9ca3af" radius={[4, 4, 0, 0]} />
            <Bar dataKey="sincePatientPop" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="absolute top-2 left-[45%]">
          <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default PublicReviewsCard

