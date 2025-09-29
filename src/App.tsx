import './App.css'

function App() {
  return (
    <div className="app-container">
      <div className="content">
        {/* Logo/Title */}
        <div className="header">
          <h1 className="title">
            Speed<span className="title-x">X</span> Tools
          </h1>
        </div>

        {/* Buttons */}
        <div className="button-group">
          {/* Payment Button */}
          <a
            href="https://speedxpayment.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="speedx-button"
          >
            <span>Payment</span>
          </a>

          {/* KPI Button */}
          <a
            href="https://spxdatanew.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="speedx-button"
          >
            <span>KPI</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default App