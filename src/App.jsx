import { useState, useEffect } from 'react'
import Header from './components/Header'
import Matrix from './components/Matrix'
import DetailModal from './components/DetailModal'
import Footer from './components/Footer'
import CompensationBenefitsReportPage from './pages/CompensationBenefitsReportPage'
import { useRoute } from './router'

// Standalone pages, keyed by route (path relative to BASE_URL)
const pages = {
  'compensation-benefits-report': CompensationBenefitsReportPage,
}

function initiativeMatchesForum(initiative, forumId) {
  if (!initiative) return false
  return initiative.forumId === forumId || (initiative.supportingForumIds || []).includes(forumId)
}

export default function App() {
  const route = useRoute()
  const Page = pages[route]
  if (Page) return <Page />
  return <MatrixApp />
}

function MatrixApp() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [selectedInitiative, setSelectedInitiative] = useState(null)
  const [selectedForumId, setSelectedForumId] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load data')
        return res.json()
      })
      .then(setData)
      .catch((err) => setError(err.message))
  }, [])

  const handleCardClick = (initiativeId) => {
    const initiative = data.initiatives[initiativeId]
    const forum = data.forums[initiative.forumId]
    const supportingForums = (initiative.supportingForumIds || [])
      .map((forumId) => data.forums[forumId] ? { id: forumId, ...data.forums[forumId] } : null)
      .filter(Boolean)
    const placements = data.segments
      .map((segment) => {
        const groups = segment.targetGroups
          .filter((tg) => tg.initiativeIds?.includes(initiativeId))
          .map((tg) => tg.title)
        if (groups.length === 0) return null
        return { id: segment.id, title: segment.title, groups }
      })
      .filter(Boolean)

    setSelectedInitiative({ ...initiative, id: initiativeId, forum, supportingForums, placements })
  }

  const handleCloseModal = () => {
    setSelectedInitiative(null)
  }

  const handleSelectForum = (forumId) => {
    setSelectedForumId(forumId)
    if (selectedInitiative && forumId && !initiativeMatchesForum(selectedInitiative, forumId)) {
      setSelectedInitiative(null)
    }
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <div className="text-center p-8">
          <p className="text-text-secondary text-lg">Unable to load data</p>
          <p className="text-text-secondary/60 text-sm mt-2">{error}</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-brand-blue/20 border-t-brand-blue rounded-full animate-spin" />
          <p className="text-text-secondary text-sm font-medium">Loading initiatives…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <Header
        forums={data.forums}
        selectedForumId={selectedForumId}
        onSelectForum={handleSelectForum}
      />
      
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-8">
        <Matrix
          segments={data.segments}
          initiatives={data.initiatives}
          forums={data.forums}
          onCardClick={handleCardClick}
          selectedId={selectedInitiative?.id}
          selectedForumId={selectedForumId}
        />
      </main>

      <Footer />

      {/* Slide-over Modal */}
      <DetailModal
        initiative={selectedInitiative}
        onClose={handleCloseModal}
      />
    </div>
  )
}
