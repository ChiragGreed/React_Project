import MacWindow from '../../window/MacWindow.jsx'
import './Pdf_application.scss';
const Pdf = () => {
  return (
    <MacWindow>
        <div className="pdf">
            <iframe src="./JS_Learn_Everything.pdf" frameBorder="0"></iframe>
        </div>
    </MacWindow>
  )
}

export default Pdf
