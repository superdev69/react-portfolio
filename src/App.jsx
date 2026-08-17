import Header from './components/header..jsx'
import Hero from './components/hero.jsx'
import RecentPosts from './components/recentposts.jsx'
import Footer from './components/footer.jsx'
import FeaturedWorks from './components/featuredworks.jsx'
import PostCard from './components/postcard.jsx'
import WorkItems from './components/workitem.jsx'
import './App.css'



function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <RecentPosts />
      <FeaturedWorks />
      <Footer />     
    </div>
  )
}

export default App