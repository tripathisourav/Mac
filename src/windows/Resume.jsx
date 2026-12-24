import { Download, ExternalLink } from 'lucide-react'
import PropTypes from 'prop-types'
import MacWindow from './MacWindow'
import { LINKS } from '../lib/constants'
import './resume.scss'

/**
 * Resume viewer — toolbar actions plus the PDF in an iframe.
 * @param {{ windowName: string }} props
 */
const Resume = ({ windowName }) => (
  <MacWindow windowName={windowName}>
    <div className="resume">
      <header className="resume__toolbar">
        <span className="resume__name">resume.pdf</span>
        <div className="resume__actions">
          <a className="resume__action" href={LINKS['Resume PDF']} download>
            <Download aria-hidden="true" /> Download
          </a>
          <a className="resume__action" href={LINKS['Resume PDF']} target="_blank" rel="noreferrer">
            <ExternalLink aria-hidden="true" /> Open in new tab
          </a>
        </div>
      </header>
      <iframe className="resume__frame" src={LINKS['Resume PDF']} title="Resume" loading="lazy" />
    </div>
  </MacWindow>
)

Resume.propTypes = {
  windowName: PropTypes.string.isRequired,
}

export default Resume
