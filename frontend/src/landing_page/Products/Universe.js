import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
        <img src="/media/smallcaseLogo.png" alt="Smallcase Logo" />


          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
         <img 
  src="/media/streakLogo.png" 
  alt="Streak Logo" 
  style={{ width: '200px', height: 'auto' }} 
/>


          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img 
  src="/media/sensibullLogo.svg" 
  alt="Sensibull Logo" 
  style={{ width: '180px', height: 'auto' }} 
/>

          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img 
  src="/media/zerodhaFundhouse.png" 
  alt="Zerodha Fundhouse" 
  style={{ width: '220px', height: 'auto' }} 
/>

          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img 
  src="/media/goldenpiLogo.png" 
  alt="GoldenPi Logo" 
  style={{ width: '200px', height: 'auto' }} 
/>

          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img 
  src="/media/dittoLogo.png" 
  alt="Ditto Logo" 
  style={{ width: '180px', height: 'auto' }} 
/>

          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;