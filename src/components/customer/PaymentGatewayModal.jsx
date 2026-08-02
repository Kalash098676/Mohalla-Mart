import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  QrCode, 
  Building2, 
  Wallet, 
  Banknote, 
  ChevronRight, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw,
  Smartphone,
  Info
} from "lucide-react";
import { formatINR, uid } from "../../utils/format";

export function PaymentGatewayModal({ isOpen, onClose, grandTotal, sellerName, onPaymentSuccess }) {
  const [activeTab, setActiveTab] = useState("upi"); // upi | card | netbanking | wallet | cod
  const [upiMethod, setUpiMethod] = useState("apps"); // apps | vpa | qr
  const [vpaInput, setVpaInput] = useState("");
  
  // Card details
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  
  // Netbanking
  const [selectedBank, setSelectedBank] = useState("");
  
  // Wallet
  const [selectedWallet, setSelectedWallet] = useState("paytm");

  // COD captcha/pin
  const [codPinInput, setCodPinInput] = useState("");
  const [codRequiredPin, setCodRequiredPin] = useState(() => Math.floor(1000 + Math.random() * 9000).toString());

  // Transaction States: 'idle' | 'processing' | 'otp' | 'success' | 'failed'
  const [txState, setTxState] = useState("idle");
  const [txStatusMessage, setTxStatusMessage] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [generatedPaymentId, setGeneratedPaymentId] = useState("");

  useEffect(() => {
    if (isOpen) {
      setTxState("idle");
      setOtpInput("");
      setCodRequiredPin(Math.floor(1000 + Math.random() * 9000).toString());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Format Card Number
  function handleCardNumberChange(e) {
    let raw = e.target.value.replace(/\D/g, "").slice(0, 16);
    let formatted = raw.replace(/(.{4})/g, "$1 ").trim();
    setCardNumber(formatted);
  }

  // Format Expiry MM/YY
  function handleExpiryChange(e) {
    let raw = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (raw.length >= 3) {
      setCardExpiry(`${raw.slice(0, 2)}/${raw.slice(2)}`);
    } else {
      setCardExpiry(raw);
    }
  }

  // Detect Card Brand
  function getCardBrand() {
    const raw = cardNumber.replace(/\s/g, "");
    if (raw.startsWith("4")) return "Visa";
    if (/^5[1-5]/.test(raw) || /^2[2-7]/.test(raw)) return "MasterCard";
    if (/^60|^65|^81|^82/.test(raw)) return "RuPay";
    return null;
  }

  function startPaymentProcess(methodLabel, requiresOtp = false) {
    setTxState("processing");
    setTxStatusMessage(`Connecting to ${methodLabel} Gateway…`);

    setTimeout(() => {
      if (requiresOtp) {
        setTxState("otp");
      } else {
        completeSuccess(methodLabel);
      }
    }, 1200);
  }

  function completeSuccess(methodLabel) {
    setTxState("processing");
    setTxStatusMessage("Verifying transaction authorization…");

    setTimeout(() => {
      const payId = `pay_${uid("mh")}`;
      setGeneratedPaymentId(payId);
      setTxState("success");
      
      setTimeout(() => {
        onPaymentSuccess({
          payment_id: payId,
          payment_method: methodLabel,
          payment_status: methodLabel.includes("COD") ? "COD - Pending" : "SUCCESS",
          paid_at: new Date().toISOString()
        });
      }, 1400);
    }, 1000);
  }

  function handleUpiPay(app = "") {
    const label = app ? `UPI (${app})` : (vpaInput ? `UPI (${vpaInput})` : "UPI QR Code");
    startPaymentProcess(label, false);
  }

  function handleCardPay(e) {
    e.preventDefault();
    if (cardNumber.replace(/\s/g, "").length < 16) {
      alert("Please enter a valid 16-digit card number.");
      return;
    }
    if (!cardExpiry || cardExpiry.length < 5) {
      alert("Please enter expiry in MM/YY format.");
      return;
    }
    if (cardCvv.length < 3) {
      alert("Please enter a 3-digit CVV.");
      return;
    }
    const brand = getCardBrand() || "Card";
    startPaymentProcess(`${brand} Card ending in ${cardNumber.slice(-4)}`, true);
  }

  function handleOtpSubmit(e) {
    e.preventDefault();
    if (otpInput.trim().length !== 6) {
      alert("Please enter the 6-digit OTP code (Demo OTP: 123456).");
      return;
    }
    completeSuccess(getCardBrand() ? `${getCardBrand()} Card` : "Credit/Debit Card");
  }

  function handleNetbankingPay() {
    if (!selectedBank) {
      alert("Please select your bank.");
      return;
    }
    startPaymentProcess(`Net Banking (${selectedBank})`, false);
  }

  function handleWalletPay() {
    const names = { paytm: "Paytm Wallet", amazon: "Amazon Pay", mobikwik: "MobiKwik" };
    startPaymentProcess(names[selectedWallet] || "Digital Wallet", false);
  }

  function handleCodPay(e) {
    e.preventDefault();
    if (codPinInput.trim() !== codRequiredPin) {
      alert(`Invalid PIN. Please enter ${codRequiredPin} to confirm COD.`);
      return;
    }
    completeSuccess("Cash on Delivery (COD)");
  }

  return (
    <div className="pg-overlay">
      <div className="pg-modal">
        {/* Modal Header */}
        <div className="pg-header">
          <div className="pg-header-left">
            <div className="pg-badge-icon">
              <ShieldCheck size={20} />
            </div>
            <div>
              <div className="pg-title">Mohalla Pay Gateway</div>
              <div className="pg-subtitle"><Lock size={12} /> 256-Bit SSL Encrypted</div>
            </div>
          </div>
          <button className="pg-close-btn" onClick={onClose} disabled={txState === "processing"}><X size={18} /></button>
        </div>

        {/* Amount Header Banner */}
        <div className="pg-banner">
          <div>
            <div className="pg-banner-label">Paying to {sellerName || "Mohalla Mart Shop"}</div>
            <div className="pg-banner-amount">{formatINR(grandTotal)}</div>
          </div>
          <div className="pg-secure-tag">
            <ShieldCheck size={14} /> Verified Merchant
          </div>
        </div>

        {/* Active Transaction Overlays */}
        {txState === "processing" && (
          <div className="pg-status-box">
            <RefreshCw size={36} className="spin-icon text-primary" />
            <div className="pg-status-title">{txStatusMessage}</div>
            <div className="pg-status-sub">Do not refresh or close this window</div>
          </div>
        )}

        {txState === "otp" && (
          <div className="pg-otp-box">
            <div className="pg-otp-header">
              <Building2 size={24} className="text-primary" />
              <h3>3D Secure Bank Verification</h3>
              <p>Enter the 6-digit OTP sent to your registered mobile number for verification.</p>
            </div>
            <form onSubmit={handleOtpSubmit} className="pg-otp-form">
              <div className="pg-otp-demo-note">
                <Info size={14} /> Demo OTP: <strong>123456</strong>
              </div>
              <input 
                type="text" 
                maxLength={6} 
                className="pg-otp-input" 
                placeholder="• • • • • •" 
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                autoFocus 
              />
              <button type="submit" className="btn btn-primary btn-block btn-lg">
                Submit & Authorize {formatINR(grandTotal)}
              </button>
              <button type="button" className="pg-link-btn" onClick={() => setTxState("idle")}>
                Cancel and pick another method
              </button>
            </form>
          </div>
        )}

        {txState === "success" && (
          <div className="pg-status-box pg-status-success">
            <CheckCircle2 size={52} className="text-success pulse-anim" />
            <div className="pg-status-title">Payment Successful!</div>
            <div className="pg-status-sub">Transaction ID: <code>{generatedPaymentId}</code></div>
            <div className="pg-status-sub">Redirecting to order confirmation…</div>
          </div>
        )}

        {/* Standard Payment Selection Interface */}
        {txState === "idle" && (
          <div className="pg-body">
            {/* Payment Method Selector Sidebar */}
            <div className="pg-sidebar">
              <button 
                className={`pg-tab ${activeTab === "upi" ? "active" : ""}`} 
                onClick={() => setActiveTab("upi")}
              >
                <QrCode size={18} />
                <span>UPI / QR</span>
                <ChevronRight size={14} className="pg-tab-arrow" />
              </button>

              <button 
                className={`pg-tab ${activeTab === "card" ? "active" : ""}`} 
                onClick={() => setActiveTab("card")}
              >
                <CreditCard size={18} />
                <span>Credit / Debit Card</span>
                <ChevronRight size={14} className="pg-tab-arrow" />
              </button>

              <button 
                className={`pg-tab ${activeTab === "netbanking" ? "active" : ""}`} 
                onClick={() => setActiveTab("netbanking")}
              >
                <Building2 size={18} />
                <span>Net Banking</span>
                <ChevronRight size={14} className="pg-tab-arrow" />
              </button>

              <button 
                className={`pg-tab ${activeTab === "wallet" ? "active" : ""}`} 
                onClick={() => setActiveTab("wallet")}
              >
                <Wallet size={18} />
                <span>Wallets</span>
                <ChevronRight size={14} className="pg-tab-arrow" />
              </button>

              <button 
                className={`pg-tab ${activeTab === "cod" ? "active" : ""}`} 
                onClick={() => setActiveTab("cod")}
              >
                <Banknote size={18} />
                <span>Cash on Delivery</span>
                <ChevronRight size={14} className="pg-tab-arrow" />
              </button>
            </div>

            {/* Main Content Area */}
            <div className="pg-content">
              {/* UPI Tab */}
              {activeTab === "upi" && (
                <div className="pg-pane">
                  <div className="pg-subnav">
                    <button className={upiMethod === "apps" ? "active" : ""} onClick={() => setUpiMethod("apps")}>UPI Apps</button>
                    <button className={upiMethod === "qr" ? "active" : ""} onClick={() => setUpiMethod("qr")}>Scan QR</button>
                    <button className={upiMethod === "vpa" ? "active" : ""} onClick={() => setUpiMethod("vpa")}>Enter UPI ID</button>
                  </div>

                  {upiMethod === "apps" && (
                    <div className="pg-upi-apps">
                      <p className="pg-pane-desc">Select your preferred UPI app to complete payment instantly:</p>
                      <div className="pg-app-grid">
                        <button className="pg-app-card" onClick={() => handleUpiPay("Google Pay")}>
                          <div className="pg-app-icon gpay">G</div>
                          <span>Google Pay</span>
                        </button>
                        <button className="pg-app-card" onClick={() => handleUpiPay("PhonePe")}>
                          <div className="pg-app-icon phonepe">Pe</div>
                          <span>PhonePe</span>
                        </button>
                        <button className="pg-app-card" onClick={() => handleUpiPay("Paytm UPI")}>
                          <div className="pg-app-icon paytm">Paytm</div>
                          <span>Paytm</span>
                        </button>
                        <button className="pg-app-card" onClick={() => handleUpiPay("BHIM")}>
                          <div className="pg-app-icon bhim">BHIM</div>
                          <span>BHIM UPI</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {upiMethod === "qr" && (
                    <div className="pg-qr-wrap">
                      <p className="pg-pane-desc">Scan this QR code with any UPI App (Google Pay, PhonePe, Paytm, etc.)</p>
                      <div className="pg-qr-card">
                        <svg viewBox="0 0 100 100" className="pg-qr-svg">
                          <rect width="100" height="100" fill="#fff" />
                          <path d="M10 10h30v30h-30z M50 10h40v10h-40z M60 30h30v20h-30z M10 50h20v40h-20z M40 60h20v30h-20z M70 70h20v20h-20z" fill="#0F6E5D" />
                          <rect x="18" y="18" width="14" height="14" fill="#fff" />
                          <rect x="22" y="22" width="6" height="6" fill="#0F6E5D" />
                        </svg>
                        <div className="pg-qr-amount">Amount: <strong>{formatINR(grandTotal)}</strong></div>
                      </div>
                      <button className="btn btn-primary btn-block" onClick={() => handleUpiPay("QR Scan")}>
                        I have completed payment on App
                      </button>
                    </div>
                  )}

                  {upiMethod === "vpa" && (
                    <div className="pg-vpa-wrap">
                      <p className="pg-pane-desc">Enter your Virtual Payment Address (VPA):</p>
                      <div className="input-with-icon">
                        <Smartphone size={16} />
                        <input 
                          type="text" 
                          className="text-input" 
                          placeholder="e.g. mobileNumber@upi or user@okicici" 
                          value={vpaInput}
                          onChange={(e) => setVpaInput(e.target.value)}
                        />
                      </div>
                      <button className="btn btn-primary btn-block btn-lg" onClick={() => handleUpiPay()} disabled={!vpaInput.trim()}>
                        Verify & Pay {formatINR(grandTotal)}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Card Tab */}
              {activeTab === "card" && (
                <form onSubmit={handleCardPay} className="pg-pane">
                  <div className="pg-card-preview">
                    <div className="pg-card-chip" />
                    <div className="pg-card-brand">{getCardBrand() || "CARD"}</div>
                    <div className="pg-card-num-disp">{cardNumber || "•••• •••• •••• ••••"}</div>
                    <div className="pg-card-row">
                      <div>
                        <div className="pg-card-lbl">CARD HOLDER</div>
                        <div className="pg-card-val">{cardName.toUpperCase() || "YOUR NAME"}</div>
                      </div>
                      <div>
                        <div className="pg-card-lbl">EXPIRES</div>
                        <div className="pg-card-val">{cardExpiry || "MM/YY"}</div>
                      </div>
                    </div>
                  </div>

                  <div className="form-stack">
                    <label className="field-label">Card Number</label>
                    <input 
                      type="text" 
                      className="text-input" 
                      placeholder="4532 1234 5678 9012" 
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      maxLength={19}
                    />

                    <div className="pg-form-grid">
                      <div>
                        <label className="field-label">Expiry Date</label>
                        <input 
                          type="text" 
                          className="text-input" 
                          placeholder="MM/YY" 
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <label className="field-label">CVV / CVC</label>
                        <input 
                          type="password" 
                          className="text-input" 
                          placeholder="123" 
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                          maxLength={4}
                        />
                      </div>
                    </div>

                    <label className="field-label">Name on Card</label>
                    <input 
                      type="text" 
                      className="text-input" 
                      placeholder="Priya Sharma" 
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 14 }}>
                    Pay {formatINR(grandTotal)}
                  </button>
                </form>
              )}

              {/* Netbanking Tab */}
              {activeTab === "netbanking" && (
                <div className="pg-pane">
                  <p className="pg-pane-desc">Select your bank for net banking authorization:</p>
                  <div className="pg-bank-grid">
                    {[
                      { id: "HDFC Bank", name: "HDFC", code: "HDFC" },
                      { id: "ICICI Bank", name: "ICICI", code: "ICICI" },
                      { id: "State Bank of India", name: "SBI", code: "SBI" },
                      { id: "Axis Bank", name: "Axis", code: "AXIS" },
                      { id: "Kotak Mahindra Bank", name: "Kotak", code: "KOTAK" },
                      { id: "Punjab National Bank", name: "PNB", code: "PNB" }
                    ].map((b) => (
                      <button 
                        key={b.id} 
                        className={`pg-bank-card ${selectedBank === b.id ? "selected" : ""}`}
                        onClick={() => setSelectedBank(b.id)}
                      >
                        <div className="pg-bank-badge">{b.code}</div>
                        <span>{b.name}</span>
                      </button>
                    ))}
                  </div>

                  <button 
                    className="btn btn-primary btn-block btn-lg" 
                    onClick={handleNetbankingPay} 
                    disabled={!selectedBank}
                    style={{ marginTop: 14 }}
                  >
                    Proceed with {selectedBank || "Selected Bank"}
                  </button>
                </div>
              )}

              {/* Wallet Tab */}
              {activeTab === "wallet" && (
                <div className="pg-pane">
                  <p className="pg-pane-desc">Choose a digital wallet for payment:</p>
                  <div className="pg-wallet-list">
                    {[
                      { id: "paytm", name: "Paytm Wallet", desc: "Link & pay using Paytm balance" },
                      { id: "amazon", name: "Amazon Pay", desc: "Pay using Amazon Pay Balance or ICICI Card" },
                      { id: "mobikwik", name: "MobiKwik", desc: "SuperCash & MobiKwik Zip" }
                    ].map((w) => (
                      <label key={w.id} className={`pg-wallet-item ${selectedWallet === w.id ? "selected" : ""}`}>
                        <input 
                          type="radio" 
                          name="wallet" 
                          checked={selectedWallet === w.id} 
                          onChange={() => setSelectedWallet(w.id)} 
                        />
                        <div>
                          <div className="pg-wallet-title">{w.name}</div>
                          <div className="pg-wallet-sub">{w.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>

                  <button className="btn btn-primary btn-block btn-lg" onClick={handleWalletPay} style={{ marginTop: 14 }}>
                    Pay via Wallet
                  </button>
                </div>
              )}

              {/* COD Tab */}
              {activeTab === "cod" && (
                <form onSubmit={handleCodPay} className="pg-pane">
                  <div className="pg-cod-box">
                    <Banknote size={32} className="text-primary" />
                    <h4>Cash on Delivery</h4>
                    <p>Pay cash or UPI directly to the delivery partner when your order arrives.</p>
                  </div>

                  <div className="pg-cod-captcha">
                    <label className="field-label">Enter Security PIN to confirm: <strong>{codRequiredPin}</strong></label>
                    <input 
                      type="text" 
                      className="text-input" 
                      placeholder="Type 4-digit PIN here" 
                      value={codPinInput}
                      onChange={(e) => setCodPinInput(e.target.value.replace(/\D/g, ""))}
                      maxLength={4}
                    />
                  </div>

                  <button type="submit" className="btn btn-accent btn-block btn-lg" disabled={codPinInput !== codRequiredPin}>
                    Confirm Order (COD)
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
