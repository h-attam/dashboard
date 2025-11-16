import OverallRatingCard from './cards/OverallRatingCard'
import PublicReviewsCard from './cards/PublicReviewsCard'
import PatientSentimentCard from './cards/PatientSentimentCard'
import LatestReviewsCard from './cards/LatestReviewsCard'
import OnlineRequestsCard from './cards/OnlineRequestsCard'
import PhoneLeadsCard from './cards/PhoneLeadsCard'
import WebsiteTrafficCard from './cards/WebsiteTrafficCard'
import SearchPositionCard from './cards/SearchPositionCard'

const OverviewContent = () => {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <OverallRatingCard />
        <PublicReviewsCard />
        <PatientSentimentCard />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <LatestReviewsCard />
        <OnlineRequestsCard />
        <PhoneLeadsCard />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <WebsiteTrafficCard />
        <SearchPositionCard />
      </div>
    </div>
  )
}

export default OverviewContent

