import { memo } from 'react'
import Pagination from './components/Pagination'
// import MutatingData from './components/MutatingData'
// import StaleTime from './components/StaleTime'
// import RefetchInterval from './components/RefetchInterval'
// import Forms from './components/forms'
// import Project from './components/Project'
// import WithoutTanstackQuery from './components/WithoutTanstackQuery'
// import TanstackQuery from './components/TanstackQuery'
// import Deduplication from './components/Deduplication'

const App = memo(() => {
  return (
    // <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#f5f5f5" }}>
    //   <Forms />
    // </div>
    // <Project />
    // <WithoutTanstackQuery />
    // <TanstackQuery />
    // <>
    //   <Deduplication />
    //   <Deduplication />
    // </>
    // <StaleTime />
    // <RefetchInterval />
    // <MutatingData />
    <Pagination />

  )
})

export default App