import "./App.scss"
import Dock from './Components/Dock/Dock.jsx'
import Github from './Components/Github/Github.jsx'
import Notes from './Components/Notes/Notes.jsx'
import Spotify from './Components/Spotify/Spotify.jsx'
import Pdf from './Components/Pdf/pdf_application.jsx'
import Cli from './Components/Cli/Cli.jsx'
const App = () => {
  return (
    <div className='app'>
      <Dock />
      <Github/>
      <Notes/>
      <Spotify/>
      <Pdf/>
      <Cli/>
    </div>
  )
}

export default App
