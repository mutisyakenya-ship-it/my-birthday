import { useEffect, useState } from 'react'
import './AgeInvestigation.css'
import Wishlist from '../Wishlist/Wishlist'

interface AgeInvestigationProps {
  onClose?: () => void
}

type InvestigationStage =
  | 'entry'
  | 'verification'
  | 'dossier'
  | 'authorization'
  | 'denied'
  | 'appeal'
  | 'wishlist'

const verificationSteps = [
  'ESTABLISHING SECURE CONNECTION...',
  'VERIFYING INVESTIGATOR CREDENTIALS...',
  'ACCESSING CLASSIFIED RECORDS...',
  'ANALYZING SUBJECT PROFILE...',
  'SEARCHING AGE DATABASE...',
  'GENERATING INVESTIGATION REPORT...',
]

const authorizationSteps = [
  'VERIFYING ACCESS CODE...',
  'CHECKING CLEARANCE LEVEL...',
  'AUTHORIZATION REQUEST RECEIVED...',
]

const allegations = [
  'Repeated refusal to disclose chronological age.',
  'Suspicious birthday celebration activity.',
  'Unusually high levels of mystery surrounding personal records.',
  'Suspected involvement in an ongoing birthday operation.',
]

const evidence = [
  'Birthday confirmed.',
  'Subject refuses to disclose age.',
  'Investigation has encountered unusual resistance.',
  'Public curiosity continues to increase.',
]

function AgeInvestigation({ onClose }: AgeInvestigationProps) {
  const [stage, setStage] = useState<InvestigationStage>('entry')
  const [verificationStep, setVerificationStep] = useState(0)
  const [authorizationStep, setAuthorizationStep] = useState(0)

  useEffect(() => {
    if (stage !== 'verification') return

    let timeoutId: number

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timeoutId = window.setTimeout(() => {
        setVerificationStep(verificationSteps.length - 1)
        setStage('dossier')
      }, 120)
      return () => window.clearTimeout(timeoutId)
    }

    let index = 0
    const revealNextStep = () => {
      if (index < verificationSteps.length) {
        setVerificationStep(index)
        index += 1
        timeoutId = window.setTimeout(revealNextStep, 520)
      } else {
        timeoutId = window.setTimeout(() => setStage('dossier'), 360)
      }
    }

    revealNextStep()
    return () => window.clearTimeout(timeoutId)
  }, [stage])

  useEffect(() => {
    if (stage !== 'authorization') return

    let timeoutId: number

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timeoutId = window.setTimeout(() => {
        setAuthorizationStep(authorizationSteps.length - 1)
        setStage('denied')
      }, 120)
      return () => window.clearTimeout(timeoutId)
    }

    let index = 0
    const revealNextStep = () => {
      if (index < authorizationSteps.length) {
        setAuthorizationStep(index)
        index += 1
        timeoutId = window.setTimeout(revealNextStep, 650)
      } else {
        timeoutId = window.setTimeout(() => setStage('denied'), 850)
      }
    }

    revealNextStep()
    return () => window.clearTimeout(timeoutId)
  }, [stage])

  const startInvestigation = () => {
    setVerificationStep(0)
    setStage('verification')
  }

  const requestFinalClearance = () => {
    setAuthorizationStep(0)
    setStage('authorization')
  }

  const progressValue = verificationStep + 1
  const authorizationProgress = authorizationStep + 1

  return (
    <section className="age-investigation" aria-label="Project Ageless investigation">
      <div className="age-investigation__grain" aria-hidden="true" />
      <div className="age-investigation__frame" data-stage={stage}>
        <header className="age-investigation__masthead">
          <div className="age-investigation__agency">
            <span className="age-investigation__seal" aria-hidden="true">RIB</span>
            <div>
              <p className="age-investigation__agency-name">REPUBLIC INTELLIGENCE BUREAU</p>
              <p className="age-investigation__division">CONFIDENTIAL INVESTIGATION DIVISION</p>
            </div>
          </div>
          <p className="age-investigation__channel">
            <span className="age-investigation__status-light" aria-hidden="true" />
            SECURE CHANNEL ESTABLISHED
          </p>
        </header>

        <div className="age-investigation__main">
          {stage === 'entry' && (
            <article className="age-investigation__entry">
              <div className="age-investigation__entry-scan" aria-hidden="true" />
              <div className="age-investigation__entry-topline">
                <span>INVESTIGATION FILE / 01</span>
                <span className="age-investigation__stamp">TOP SECRET</span>
              </div>

              <p className="age-investigation__eyebrow">A CLASSIFIED BIRTHDAY OPERATION</p>
              <h1 className="age-investigation__project-title">WANT TO KNOW MY AGE?</h1>

              <div className="age-investigation__case-meta" aria-label="Case metadata">
                <p><span>CASE NO</span><strong>RIB-24-12-2026</strong></p>
                <p><span>CLASSIFICATION</span><strong>TOP SECRET</strong></p>
                <p><span>CASE STATUS</span><strong className="age-investigation__active">ACTIVE</strong></p>
              </div>

              <div className="age-investigation__entry-copy">
                <p className="age-investigation__lead">
                  An individual has been identified as deliberately withholding
                  information regarding his chronological age.
                </p>
                <p className="age-investigation__supporting">
                  Intelligence suggests that the subject has successfully avoided
                  public disclosure. Your authorization is required to investigate
                  this matter.
                </p>
              </div>

              <aside className="age-investigation__security-note">
                <span className="age-investigation__security-icon" aria-hidden="true">!</span>
                <p>
                  <strong>SECURE TERMINAL</strong>
                  <span>All investigative activity is being recorded.</span>
                </p>
                <span className="age-investigation__terminal-code">SYS: READY</span>
              </aside>

              <button
                className="age-investigation__button age-investigation__button--primary"
                type="button"
                onClick={startInvestigation}
              >
                INITIATE INVESTIGATION
                <span aria-hidden="true">→</span>
              </button>
            </article>
          )}

          {stage === 'verification' && (
            <section
              className="age-investigation__verification"
              aria-labelledby="age-investigation-verification-title"
              aria-busy="true"
            >
              <p className="age-investigation__eyebrow">SECURITY PROTOCOL 04.12</p>
              <h1 id="age-investigation-verification-title">VERIFYING AUTHORIZATION</h1>
              <p className="age-investigation__verification-copy">
                Establishing a protected link to the investigation archive.
              </p>

              <div
                className="age-investigation__progress"
                role="progressbar"
                aria-label="Security verification progress"
                aria-valuemin={0}
                aria-valuemax={verificationSteps.length}
                aria-valuenow={progressValue}
                data-progress={progressValue}
              >
                <span />
              </div>

              <ol className="age-investigation__status-list">
                {verificationSteps.map((message, index) => {
                  const status = index < verificationStep
                    ? 'complete'
                    : index === verificationStep
                      ? 'current'
                      : 'pending'

                  return (
                    <li
                      className={`age-investigation__status-line age-investigation__status-line--${status}`}
                      key={message}
                    >
                      <span className="age-investigation__status-mark" aria-hidden="true" />
                      {message}
                    </li>
                  )
                })}
              </ol>
              <p className="age-investigation__live-status" role="status" aria-live="polite">
                {verificationSteps[verificationStep]}
              </p>
              <span className="age-investigation__verification-scan" aria-hidden="true" />
            </section>
          )}

          {stage === 'dossier' && (
            <article className="age-investigation__dossier" aria-labelledby="age-investigation-dossier-title">
              <header className="age-investigation__document-header">
                <div>
                  <p className="age-investigation__eyebrow">REPUBLIC INTELLIGENCE BUREAU</p>
                  <h1 id="age-investigation-dossier-title">CLASSIFIED INVESTIGATION REPORT</h1>
                  <p className="age-investigation__case-number">CASE NO: RIB-24-12-2026</p>
                </div>
                <span className="age-investigation__stamp age-investigation__stamp--large">
                  TOP SECRET
                  <small>AUTHORIZED EYES ONLY</small>
                </span>
              </header>

              <section className="age-investigation__details" aria-label="Investigation details">
                <p><span>SUBJECT</span><strong>THE BIRTHDAY CELEBRANT</strong></p>
                <p><span>CASE STATUS</span><strong className="age-investigation__active">ACTIVE</strong></p>
                <p><span>THREAT LEVEL</span><strong>UNDISCLOSED</strong></p>
                <p><span>INVESTIGATION CATEGORY</span><strong>AGE CONCEALMENT</strong></p>
              </section>

              <section className="age-investigation__document-section">
                <div className="age-investigation__section-heading">
                  <span>01</span>
                  <h2>KNOWN ALLEGATIONS</h2>
                </div>
                <ol className="age-investigation__allegations">
                  {allegations.map((allegation, index) => (
                    <li key={allegation} style={{ '--row': index } as React.CSSProperties}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <p>{allegation}</p>
                      {index === 2 && (
                        <span className="age-investigation__redaction" aria-label="redacted">
                          ██████████
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </section>

              <section className="age-investigation__document-section age-investigation__document-section--evidence">
                <div className="age-investigation__section-heading">
                  <span>02</span>
                  <h2>EVIDENCE LOG</h2>
                </div>
                <ol className="age-investigation__evidence">
                  {evidence.map((item, index) => (
                    <li key={item} style={{ '--row': index } as React.CSSProperties}>
                      <span>EVIDENCE {String(index + 1).padStart(3, '0')}</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <div className="age-investigation__redacted-note">
                <span>SUPPLEMENTAL RECORD</span>
                <span className="age-investigation__redaction" aria-label="redacted">
                  ██████████████████
                </span>
                <span>CONTENT WITHHELD BY SUBJECT REQUEST</span>
              </div>

              <footer className="age-investigation__document-footer">
                <span>RIB / CDI / 24-12-2026</span>
                <span>PAGE 01 OF 01</span>
              </footer>

              <button
                className="age-investigation__button age-investigation__button--primary"
                type="button"
                onClick={requestFinalClearance}
              >
                REQUEST FINAL CLEARANCE
                <span aria-hidden="true">→</span>
              </button>
            </article>
          )}

          {stage === 'authorization' && (
            <section
              className="age-investigation__authorization"
              aria-labelledby="age-investigation-authorization-title"
              aria-busy="true"
            >
              <div className="age-investigation__authorization-mark" aria-hidden="true">
                <span />
              </div>
              <p className="age-investigation__eyebrow">FINAL CLEARANCE REVIEW</p>
              <h1 id="age-investigation-authorization-title">FINAL SECURITY AUTHORIZATION</h1>
              <p className="age-investigation__authorization-copy">
                Your request has been escalated to the director's secure review channel.
              </p>

              <ol className="age-investigation__authorization-list">
                {authorizationSteps.map((message, index) => {
                  const status = index < authorizationStep
                    ? 'complete'
                    : index === authorizationStep
                      ? 'current'
                      : 'pending'

                  return (
                    <li
                      className={`age-investigation__status-line age-investigation__status-line--${status}`}
                      key={message}
                    >
                      <span className="age-investigation__status-mark" aria-hidden="true" />
                      {message}
                    </li>
                  )
                })}
              </ol>
              <p className="age-investigation__live-status" role="status" aria-live="polite">
                {authorizationSteps[authorizationStep]}
              </p>
              <div
                className="age-investigation__progress age-investigation__progress--authorization"
                role="progressbar"
                aria-label="Final authorization progress"
                aria-valuemin={0}
                aria-valuemax={authorizationSteps.length}
                aria-valuenow={authorizationProgress}
                data-progress={authorizationProgress}
              >
                <span />
              </div>
              <p className="age-investigation__authorization-note">
                PLEASE REMAIN AT YOUR TERMINAL
              </p>
            </section>
          )}

          {stage === 'denied' && (
            <section
              className="age-investigation__rejection"
              aria-labelledby="age-investigation-rejection-title"
            >
              <span className="age-investigation__rejection-flash" aria-hidden="true" />
              <div className="age-investigation__rejection-header">
                <span className="age-investigation__warning-indicator">
                  SECURITY ALERT
                </span>
                <span>FINAL AUTHORIZATION RESPONSE / 403</span>
              </div>

              <div className="age-investigation__denied-lockup">
                <p className="age-investigation__denied-kicker">RIB SECURITY PROTOCOL ENGAGED</p>
                <h1
                  className="age-investigation__denied-title"
                  id="age-investigation-rejection-title"
                  aria-live="assertive"
                >
                  ACCESS DENIED
                  <span className="age-investigation__glitch-layer age-investigation__glitch-layer--one" aria-hidden="true">
                    ACCESS DENIED
                  </span>
                  <span className="age-investigation__glitch-layer age-investigation__glitch-layer--two" aria-hidden="true">
                    ACCESS DENIED
                  </span>
                </h1>
                <p className="age-investigation__error">
                  ERROR 403 <span>— UNAUTHORIZED ACCESS</span>
                </p>
              </div>

              <div className="age-investigation__rejection-grid">
                <div className="age-investigation__security-seal" aria-label="Access rejected">
                  <span>RIB</span>
                  <strong>DENIED</strong>
                  <small>SECURITY SEAL</small>
                </div>
                <div className="age-investigation__decision-record">
                  <p><span>SUBJECT AGE</span><strong>███████████</strong></p>
                  <p><span>CLEARANCE LEVEL</span><strong>INSUFFICIENT</strong></p>
                  <p><span>DECISION</span><strong className="age-investigation__decision-denied">ACCESS DENIED</strong></p>
                </div>
              </div>

              <p className="age-investigation__rejection-message">
                Unfortunately, your current clearance level does not permit access
                to this classified information.
              </p>
              <p className="age-investigation__rejection-closer">
                Some mysteries are better left unsolved.
              </p>

              <button
                className="age-investigation__button age-investigation__button--appeal"
                type="button"
                onClick={() => setStage('appeal')}
              >
                APPEAL TO  DIRECTOR AMBROSE
                <span aria-hidden="true">→</span>
              </button>
            </section>
          )}

          {stage === 'appeal' && (
            <section className="age-investigation__appeal" aria-labelledby="age-investigation-appeal-title">
              <div className="age-investigation__appeal-panel">
                <header className="age-investigation__appeal-header">
                  <div>
                    <p className="age-investigation__eyebrow">REPUBLIC INTELLIGENCE BUREAU</p>
                    <h1 id="age-investigation-appeal-title">OFFICE OF THE DIRECTOR</h1>
                  </div>
                  <span className="age-investigation__appeal-mark" aria-hidden="true">OD</span>
                </header>

                <p className="age-investigation__appeal-subtitle">FINAL APPEAL REVIEW</p>
                <p className="age-investigation__appeal-received">
                  Your appeal has been received and reviewed by the highest authority.
                </p>
                <div className="age-investigation__appeal-divider" />
                <p>
                  After careful consideration, the board has unanimously concluded
                  that you are not emotionally prepared for this information.
                </p>
                <p>
                  Your curiosity has been acknowledged. Your access request has been rejected.
                </p>

                <div className="age-investigation__directive">
                  <span>FINAL DIRECTIVE</span>
                  <strong>Enjoy the celebration.<br />Stop investigating.</strong>
                </div>

                <div className="age-investigation__case-closed">
                  <span className="age-investigation__closed-mark" aria-hidden="true">✓</span>
                  <p>
                    <strong>INVESTIGATION CLOSED</strong>
                    <span>CASE STATUS: PERMANENTLY CLASSIFIED</span>
                  </p>
                </div>

                <button
                  className="age-investigation__button age-investigation__button--return"
                  type="button"
                  onClick={() => setStage('wishlist')}
                >
                  BUY AMBROSE A GIFT & COME TO THE PARTY
                  <span aria-hidden="true">→</span>
                </button>
              </div>
              <p className="age-investigation__appeal-reference">
                DIRECTOR'S OFFICE / DECISION FINAL / NO FURTHER APPEALS
              </p>
            </section>
          )}

          {stage === 'wishlist' && (
            <Wishlist onBack={() => setStage('appeal')} onClose={onClose} />
          )}
        </div>

        <footer className="age-investigation__system-footer">
          <span>RIB // CONFIDENTIAL INVESTIGATION DIVISION</span>
          <span>FICTIONAL BIRTHDAY OPERATION</span>
          <span>SECURE SESSION ACTIVE</span>
        </footer>
      </div>
    </section>
  )
}

export default AgeInvestigation