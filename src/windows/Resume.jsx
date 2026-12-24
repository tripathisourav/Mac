import React from 'react'
import MacWindow from './MacWindow'
import './resume.scss'

const Resume = ( {windowName, setWindowState} ) => {
  return (
    <div>
      <MacWindow  windowName={windowName} setWindowState={setWindowState}>
        <div className="resume-window">
            <iframe src="./resume.pdf" frameBorder="0"></iframe>
            {/* iframe ya embed koi bhi tag use kr skte hai */}
        </div>
      </MacWindow>
    </div>
  )
}

export default Resume
