import { TailSpin } from 'react-loader-spinner';
import './Loader.css'; // Add this CSS file

const Loader = () => {
  return (
    <div className="loader-overlay">
      <div className="loader-container">
        <div className="spinner-wrapper">
          <TailSpin 
            height="80" 
            width="80" 
            color="#28e125" 
            ariaLabel="loading"
          />
          <div className="glow-ring"></div>
        </div>
        <div className="loader-text">
          {/* <h2 className="loading-title">Loading...</h2> */}
          <p className="loading-subtitle">Preparing your data</p>
        </div>
      </div>
    </div>
  )
}

export default Loader
