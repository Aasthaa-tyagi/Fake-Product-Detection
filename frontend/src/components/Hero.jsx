import QRGrid from "./QRGrid";
import Manufacturer from './Manufacturer';
import { useState } from "react";

function Hero() {
  const [showModal, setShowModal] = useState(false);
  const qrPattern = [
    1,0,1,1,0,1,1,0,1,
    1,0,0,0,1,0,0,0,1,
    1,0,1,0,1,0,1,0,1,
    1,1,0,0,0,1,0,1,0,
    0,1,1,0,0,0,1,1,0,
    1,0,0,1,0,0,0,0,1,
    1,0,1,0,0,1,0,1,0,
    1,1,0,1,1,0,1,0,1,
    0,1,1,0,1,1,0,1,1
  ];
  return ( 
    <>
    <section className="hero">
      <h1>TRUSTTRACE: Fake Product Detection</h1>

      <p>
        Ensure authenticity using blockchain technology. Verify before you buy.
      </p>

      <div className="hero-btns">
        <button className="btn-primary"  onClick={() =>
              document
                .querySelector(".scanner-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }>Scan Product</button>
        <button className="btn-outline" onClick={() => setShowModal(true)}>Manufacturer Login</button>
      </div>

  {/*<div>
    <div class="hero-badge">
    {/*  <span class="badge-dot"></span>
      Blockchain Verified System
    </div>
    <h1>Detect Fake<span>Products Instantly</span></h1>
    <p class="hero-desc">QR code scan karo aur hamare immutable blockchain ledger se real-time mein verify karo. Har product ki authenticity guaranteed.</p>
    <div class="hero-btns">
      <button class="btn-primary" onclick="document.querySelector('.scanner-section').scrollIntoView({behavior:'smooth'})">Scan Now</button>
      <button class="btn-outline">How It Works</button>
    </div>
  </div>*/}

  <div className="qr-visual">
    <div className="orbit-ring"><div class="orbit-dot"></div></div>
    <div className="orbit-ring"><div class="orbit-dot"></div></div>
    <div className="qr-frame">
      <div className="qr-corner tl"></div>
      <div className="qr-corner tr"></div>
      <div className="qr-corner bl"></div>
      <div className="qr-corner br"></div>
      <div className="scan-line"></div>
      <div className="qr-grid" id="qr-grid">
         {qrPattern.map((v, i) => (
            <div key={i} className={`qr-cell ${v ? "on" : ""}`} />
          ))}
      </div>
    </div>
  </div>


    </section>
      <QRGrid/>
    {showModal && (
        <Manufacturer onClose={() => setShowModal(false)} />
      )}
   </> 
  );
  
}

export default Hero;