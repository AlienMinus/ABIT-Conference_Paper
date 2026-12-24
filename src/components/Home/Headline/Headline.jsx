import React from 'react'
import { Link } from 'react-router-dom'
import headlineData from '../../../data/headline.json'
import './Headline.css'

const Headline = () => {
  const renderSequence = () => (
    <div className="headline-sequence">
      {headlineData.messages.map((message) => (
        <div className="headline-message" key={message.text}>
          <span className="headline-new">NEW</span>
          <span>{message.text}</span>
          {message.href && (
            message.href.startsWith('/assets/') ? (
              <a
                className="headline-link"
                href={message.href}
                download
                target="_blank"
                rel="noopener noreferrer"
              >
                Click Here
              </a>
            ) : (
              <Link className="headline-link" to={message.href}>
                Click Here
              </Link>
            )
          )}
        </div>
      ))}
    </div>
  )

  return (
    <section className="headline-banner" aria-label="Conference announcements">
      <div className="headline-track">
        {renderSequence()}
        {renderSequence()}
      </div>
    </section>
  )
}

export default Headline
