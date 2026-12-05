import { useEffect, useState } from 'react'
import ISO6391 from 'iso-639-1'
import Penny from './assets/penny.png'
import Logo from './assets/logo.png'
import './App.css'

const TOTAL_STEPS = 4
const PREFERRED_LANGUAGES = ISO6391.getAllNames().sort((first, second) =>
  first.localeCompare(second),
)

function StepOne() {
  return (
    <>
      <h1>Let's get started</h1>
      <p>
        We'll generate your <code>security.txt</code> file in no time. Don't worry, we'll
        guide you, step-by-step.
      </p>
      <div className="wizard-duration">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        <span>Takes 3 minutes</span>
      </div>
    </>
  )
}

function StepTwo() {
  return (
    <>
      <h1>How does it help?</h1>
      <p>
        A <code>security.txt</code> file is a simple text file where you can provide contact information to security researchers, so
        they can easily report vulnerabilities.
      </p>
      <br/>
      <p>
        It's a win-win, you help security researches, and they help you!
      </p>
      <br/>
      <p>See examples:</p>
      <div className="example-links" aria-label="Security.txt examples">
        <a className="decorated-link example-link" href="https://www.google.com/.well-known/security.txt" target="_blank" rel="noreferrer">Google</a>
        <a className="decorated-link example-link" href="https://www.apple.com/.well-known/security.txt" target="_blank" rel="noreferrer">Apple</a>
        <a className="decorated-link example-link" href="https://www.amazon.com/.well-known/security.txt" target="_blank" rel="noreferrer">Amazon</a>
      </div>
    </>
  )
}

function StepThree({
  contactEmail,
  onContactEmailChange,
}: {
  contactEmail: string
  onContactEmailChange: (value: string) => void
}) {
  return (
    <>
      <h2 className="wizard-question" id="contact-email-question">
        What's your contact e-mail? <span className="required-mark" aria-hidden="true">*</span>
      </h2>
      <p id="contact-email-description">
        Add an email address where security researchers can reach you about
        potential vulnerabilities.
      </p>
      <input
        className="wizard-input"
        type="email"
        required
        value={contactEmail}
        onChange={(event) => onContactEmailChange(event.target.value)}
        placeholder="security@example.com"
        aria-labelledby="contact-email-question"
        aria-describedby="contact-email-description"
        autoComplete="email"
      />
      <div className="wizard-duration">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M4 20 20 4" />
        </svg>
        <span>We won't save or use your email</span>
      </div>
    </>
  )
}

function StepFour({
  selectedLanguages,
  onToggleLanguage,
}: {
  selectedLanguages: string[]
  onToggleLanguage: (language: string) => void
}) {
  const [languageSearch, setLanguageSearch] = useState('')
  const filteredLanguages = PREFERRED_LANGUAGES.filter((language) =>
    language.toLowerCase().includes(languageSearch.trim().toLowerCase()),
  )

  return (
    <>
      <h2 className="wizard-question">Which languages do you prefer?</h2>
      <p>Researchers will be recommended to use these languages when reporting vulnerabilities.</p>
      <details className="language-dropdown">
        <summary>
          <span className="language-summary-label">
            {selectedLanguages.length > 0
              ? `${selectedLanguages.length} selected`
              : 'Choose languages'}
          </span>
        </summary>
        <input
          className="language-search"
          type="search"
          value={languageSearch}
          onChange={(event) => setLanguageSearch(event.target.value)}
          placeholder="Search languages"
          aria-label="Search languages"
        />
        <div className="language-options">
          {filteredLanguages.length > 0 ? (
            filteredLanguages.map((language) => (
              <label key={language}>
                <input
                  type="checkbox"
                  checked={selectedLanguages.includes(language)}
                  onChange={() => onToggleLanguage(language)}
                />
                {language}
              </label>
            ))
          ) : (
            <p className="language-no-results">No matching languages</p>
          )}
        </div>
      </details>
    </>
  )
}

function WizardComplete({
  contactEmail,
  selectedLanguages,
}: {
  contactEmail: string
  selectedLanguages: string[]
}) {
  const [copyStatus, setCopyStatus] = useState('')
  const preferredLanguages = selectedLanguages
    .map((language) => ISO6391.getCode(language))
    .filter(Boolean)
    .join(', ')
  const securityTxt = [
    `Contact: mailto:${contactEmail.trim()}`,
    ...(preferredLanguages
      ? [`Preferred-Languages: ${preferredLanguages}`]
      : []),
  ].join('\n')

  async function copySecurityTxt() {
    try {
      await navigator.clipboard.writeText(securityTxt)
      setCopyStatus('Copied')
    } catch {
      setCopyStatus('Copy failed')
    }
  }

  function downloadSecurityTxt() {
    const file = new Blob([securityTxt], { type: 'text/plain;charset=utf-8' })
    const fileUrl = URL.createObjectURL(file)
    const downloadLink = document.createElement('a')
    downloadLink.href = fileUrl
    downloadLink.download = 'security.txt'
    document.body.appendChild(downloadLink)
    downloadLink.click()
    downloadLink.remove()
    window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000)
  }

  return (
    <>
      <h1>Ready to add</h1>
      <p>Your <code>security.txt</code> file is ready! Create a folder <code>.well-known</code> in your website's root directory and place the file there.</p>
      <div className="security-txt-card">
        <pre className="security-txt-preview"><code>{securityTxt}</code></pre>
        <div className="security-txt-toolbar">
          <div className="security-txt-actions">
            <button
              className="security-txt-action"
              type="button"
              aria-label="Copy security.txt"
              title="Copy security.txt"
              onClick={copySecurityTxt}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="8" y="8" width="12" height="12" rx="2" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
              </svg>
            </button>
            <button
              className="security-txt-action"
              type="button"
              aria-label="Download security.txt"
              title="Download security.txt"
              onClick={downloadSecurityTxt}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3" />
              </svg>
            </button>
            <span className="security-txt-copy-status" aria-live="polite">
              {copyStatus}
            </span>
          </div>
          <span className="security-txt-filename">security.txt</span>
        </div>
      </div>
    </>
  )
}

function App() {
  const [activeStep, setActiveStep] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [contactEmail, setContactEmail] = useState('')
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [githubStars, setGithubStars] = useState<number | null>(null)
  const isActionDisabled = activeStep === 2 && !contactEmail.trim()

  useEffect(() => {
    const controller = new AbortController()

    fetch('https://api.github.com/repos/pennyopen/securitytxt', {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load repository stars')
        }
        return response.json() as Promise<{ stargazers_count: number }>
      })
      .then((repository) => setGithubStars(repository.stargazers_count))
      .catch(() => {})

    return () => controller.abort()
  }, [])

  return (
    <>
      <header className="navbar">
        <a className="brand" href="/securitytxt/" aria-label="security.txt home">
          <img src={Logo} alt="" />
          <span>security.txt</span>
        </a>
        <a
          className="github-link"
          href="https://github.com/pennyopen/securitytxt/"
          target="_blank"
          rel="noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.63 1.21 3.27.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.5.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
          </svg>
          <span>Repository</span>
          {githubStars !== null && (
            <span className="github-stars" aria-label={`${githubStars} stars`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
              </svg>
              {new Intl.NumberFormat().format(githubStars)}
            </span>
          )}
        </a>
      </header>

      <div className="wizard-steps" aria-label="Wizard progress">
        {Array.from({ length: TOTAL_STEPS }, (_, index) => (
          <span
            key={index}
            className={`wizard-pill${index === activeStep ? ' is-active' : ''}${index < activeStep || isComplete ? ' is-complete' : ''}`}
            aria-label={`Step ${index + 1}${index === activeStep ? ', current' : ''}`}
            aria-current={index === activeStep && !isComplete ? 'step' : undefined}
          />
        ))}
      </div>

      <section id="center">
        <div className="wizard">
          <div className="wizard-content" aria-live="polite">
            {isComplete ? (
              <WizardComplete
                contactEmail={contactEmail}
                selectedLanguages={selectedLanguages}
              />
            ) : activeStep === 0 ? (
              <StepOne />
            ) : activeStep === 1 ? (
              <StepTwo />
            ) : activeStep === 2 ? (
              <StepThree
                contactEmail={contactEmail}
                onContactEmailChange={setContactEmail}
              />
            ) : (
              <StepFour
                selectedLanguages={selectedLanguages}
                onToggleLanguage={(language) =>
                  setSelectedLanguages((current) =>
                    current.includes(language)
                      ? current.filter((item) => item !== language)
                      : [...current, language],
                  )
                }
              />
            )}
          </div>
        </div>
      </section>

      <section className="wizard-actions" aria-label="Wizard navigation">
        {activeStep > 0 && !isComplete && (
          <button
            className="wizard-back"
            type="button"
            aria-label="Previous step"
            title="Previous step"
            onClick={() => setActiveStep((step) => step - 1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5m7 7-7-7 7-7" />
            </svg>
          </button>
        )}
        <button
          className="wizard-button"
          type="button"
          disabled={isActionDisabled}
          onClick={() => {
            if (isComplete) {
              setActiveStep(0)
              setIsComplete(false)
              setContactEmail('')
              setSelectedLanguages([])
            } else if (activeStep === TOTAL_STEPS - 1) {
              setIsComplete(true)
            } else {
              setActiveStep((step) => step + 1)
            }
          }}
        >
          {isComplete ? 'Start again' : activeStep === TOTAL_STEPS - 1 ? 'Finish' : 'Continue'}
        </button>
      </section>

      <div className="ticks"></div>
      <section id="spacer" aria-hidden="true"></section>

      <footer className="site-footer">
        <div className="footer-brand">
          <img className="penny-footer-logo" src={Penny} alt="Penny" />
          <span>
            More goodies at{' '}
            <a
              className="penny-github-link decorated-link"
              href="https://github.com/pennyopen/"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.63 1.21 3.27.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.5.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              pennyopen
            </a>
          </span>
        </div>
        <div className="footer-description">
          <p>
            Our tool helps you create a <code>security.txt</code> file to
            provide security researchers an easy way to contact you.
          </p>
          <p>
            This tool is open source. Licensed under Apache 2.0.
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
