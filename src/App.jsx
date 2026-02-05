import "./App.scss"
import Dock from './Components/Dock'
import Github from './Components/github'

const App = () => {
  return (
    <div className='app'>
      <Dock />
      <Github/>
    </div>
  )
}

export default App
