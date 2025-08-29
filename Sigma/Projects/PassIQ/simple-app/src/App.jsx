import Header from './components/Header'
import Manager from './components/Manager'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <div className='flex flex-col items-center relative h-screen bg-green-100'>
        <Header />
        <Manager />
        <Footer />
      </div>
    </>
  )
}

export default App
