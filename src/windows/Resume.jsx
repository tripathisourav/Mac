import MacWindow from './MacWindow'
import './resume.scss'

const Resume = ({ windowName }) => {
  const url = '/resume.pdf'
  return (
    <MacWindow windowName={windowName}>
      <div className="resume-window">
        <div className="resume-toolbar">
          <span className="name">resume.pdf</span>
          <div className="resume-actions">
            <a href={url} download>Download</a>
            <a href={url} target="_blank" rel="noreferrer">Open in new tab</a>
          </div>
        </div>
        <iframe src={url} title="Resume" frameBorder="0" />
      </div>
    </MacWindow>
  )
}

export default Resume
