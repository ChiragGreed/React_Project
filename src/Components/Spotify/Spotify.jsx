import MacWindow from '../../window/MacWindow.jsx'
import './Spotify.scss'

const Spotify = () => {
    return (
        <MacWindow>
            <div className="spotify">
                <iframe
                    data-testid="embed-iframe"
                    src="https://open.spotify.com/embed/playlist/4g4BAZEcVV9sMZ0gOlEFJw?utm_source=generator&theme=0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                />

            </div>
        </MacWindow>
    )
}

export default Spotify
