import Header from './Header'
import Sidebar from './Sidebar'
import OverviewContent from './OverviewContent'

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex pt-16">
        <Sidebar />
        <div className="flex-1 ml-64">
          <OverviewContent />
        </div>
      </div>
    </div>
  )
}

export default Dashboard

