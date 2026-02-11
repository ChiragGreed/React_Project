import MacWindow from '../../window/MacWindow.jsx'
import './Notes.scss';
import { useState, useEffect } from 'react'
import Markdown from 'react-markdown';

const Notes = () => {

  const [markdown, setMarkdown] = useState(null);

  useEffect(() => {
    fetch('/Note.md')
      .then(res => res.text())
      .then(text => setMarkdown(text))
  }, [])

  return (
    <MacWindow>
      <div className="notes">
        <div className="notes_main">
          {markdown ? <Markdown>{markdown}</Markdown> : <p>Loading...</p>}
        </div>
      </div>
    </MacWindow>
  )
}

export default Notes
