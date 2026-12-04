import React, { useState } from 'react'
import { FaCopy, FaCheck } from 'react-icons/fa'
import './Registration.css'
import registrationData from '../../../data/registration.json'
import IconMapper from '../../IconMapper/IconMapper'

const Registration = () => {
  const { title, description, feeTitle, table, notes, bankDetails, registrationLink } = registrationData
  const [copiedField, setCopiedField] = useState(null)

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(label)
      setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev))
      }, 2000)
    } catch {
      // Clipboard API unavailable; ignore silently
    }
  }

  return (
    <div className="registration-container">
      <div className="registration-header">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="registration-section">
        <h2>{feeTitle}</h2>
        <div className="registration-table-container">
          <table className="reg-table">
            <thead>
              <tr>
                {table.headers.map((header, index) => (
                  <th key={index}>
                    {header.text}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, index) => (
                <tr key={index}>
                  <td><strong>{row.category}</strong></td>
                  {row.values.map((val, idx) => (
                    <td key={idx}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="registration-section">
        <h2>{notes.title}</h2>
        <ul className="registration-list check-list">
          {notes.list.map((item, index) => (
            <li key={index}>
              <IconMapper iconName="BsCheck2Circle" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {bankDetails && (
        <div className="registration-section">
          <h2>{bankDetails.title}</h2>
          <div className="reg-bank-card">
            {(bankDetails.paymentMethodTitle || bankDetails.paymentMethodBadge) && (
              <div className="reg-bank-subheader">
                {bankDetails.paymentMethodTitle && (
                  <h3 className="reg-bank-subheading">{bankDetails.paymentMethodTitle}</h3>
                )}
                {bankDetails.paymentMethodBadge && (
                  <span className="reg-bank-badge">{bankDetails.paymentMethodBadge}</span>
                )}
              </div>
            )}
            <div className="reg-bank-grid">
              {bankDetails.logo && (
                <div className="reg-bank-box reg-bank-logo-box">
                  <img src={bankDetails.logo} alt={bankDetails.logoAlt || 'Bank Logo'} />
                </div>
              )}
              {bankDetails.details.map((item, index) => (
                <div key={index} className="reg-bank-box reg-bank-detail-item">
                  <span className="reg-bank-label">{item.label}</span>
                  <div className="reg-bank-value-row">
                    <span className="reg-bank-value">{item.value}</span>
                    {item.copyable && (
                      <button
                        type="button"
                        className="reg-bank-copy-btn"
                        onClick={() => handleCopy(item.label, item.value)}
                        aria-label={`Copy ${item.label}`}
                        title={`Copy ${item.label}`}
                      >
                        {copiedField === item.label ? <FaCheck /> : <FaCopy />}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {(bankDetails.beneficiaryAddress || bankDetails.registrationDeadline) && (
              <div className="reg-bank-meta-grid">
                {bankDetails.beneficiaryAddress && (
                  <div className="reg-bank-box reg-bank-meta-box">
                    <span className="reg-bank-label">{bankDetails.beneficiaryAddress.title}</span>
                    <p className="reg-bank-address-lines">
                      {bankDetails.beneficiaryAddress.lines.map((line, idx) => (
                        <React.Fragment key={idx}>
                          {line}
                          {idx < bankDetails.beneficiaryAddress.lines.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                )}

                {bankDetails.registrationDeadline && (
                  <div className="reg-bank-box reg-bank-meta-box">
                    <span className="reg-bank-label">{bankDetails.registrationDeadline.title}</span>
                    <div className="reg-bank-value-row">
                      <span className="reg-bank-value">{bankDetails.registrationDeadline.date}</span>
                    </div>
                    {bankDetails.registrationDeadline.note && (
                      <p className="reg-bank-subnote">{bankDetails.registrationDeadline.note}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="registration-action">
        <button className="reg-btn" disabled style={{ cursor: 'not-allowed', opacity: 0.5, border: 'none' }}>
          {registrationLink.text}
        </button>
        <p className="coming-soon-text">{registrationLink.comingSoonText}</p>
      </div>
    </div>
  )
}

export default Registration
