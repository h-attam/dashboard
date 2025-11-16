import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const trafficData = [
  { source: 'Direct', value: 14750, percentage: 55, color: '#3b82f6' },
  { source: 'Organic', value: 8000, percentage: 30, color: '#10b981' },
  { source: 'Referral', value: 3000, percentage: 11, color: '#f59e0b' },
  { source: 'Social', value: 1001, percentage: 4, color: '#9ca3af' },
]

const WebsiteTrafficCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Website Traffic</h3>
      <div className="mb-4">
        <div className="text-3xl font-bold text-gray-900">26,751</div>
        <p className="text-sm text-gray-600">Unique Visitors</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={trafficData} layout="vertical">
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis dataKey="source" type="category" tick={{ fontSize: 12 }} width={80} />
            <Tooltip />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {trafficData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 space-y-2">
        {trafficData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: item.color }}></div>
              <span className="text-sm text-gray-600">{item.source}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-900">{item.value.toLocaleString()}</span>
              <span className="text-sm text-gray-500">{item.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WebsiteTrafficCard

