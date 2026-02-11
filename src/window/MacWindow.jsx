import { Rnd } from 'react-rnd';
import "./window.scss";

const MacWindow = ({ children }) => {
  return (
    <Rnd className="Rnd" default={{ x: 0, y:0, width:355, height:320}}>

      <div className="window">

        <div className="window_header">

          <div className="dots">
            <div className="dot red_dot"></div>
            <div className="dot yellow_dot"></div>
            <div className="dot green_dot"></div>
          </div>
          <p>_@chirag34/--</p>

        </div>

        <div className="window_content">
          {children}
        </div>
      </div>

    </Rnd>
  )
}

export default MacWindow
