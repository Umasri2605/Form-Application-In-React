import React, { useState } from "react";

function App() {
  const [type, setType] = useState("");
  const [services, setServices] = useState([]);

  const [formData, setFormData] = useState({
    rentAmount: "",
    maintenance: "",
    collegeFee: "",
    tuitionFee: "",
    rechargeType: "",
    rechargeAmount: "",
    handlingFee: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentOption, setPaymentOption] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "rentAmount") {
      const maintenance = value ? value * 0.05 : "";
      setFormData({
        ...formData,
        rentAmount: value,
        maintenance: maintenance,
      });
    } else if (name === "rechargeAmount") {
      const handling = value ? value * 0.05 : "";
      setFormData({
        ...formData,
        rechargeAmount: value,
        handlingFee: handling,
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const addService = () => {
    let amount = 0;

    if (type === "rent") {
      amount =
        Number(formData.rentAmount) +
        Number(formData.maintenance);
    } else if (type === "education") {
      amount =
        Number(formData.collegeFee) +
        Number(formData.tuitionFee);
    } else if (type === "recharge") {
      amount =
        Number(formData.rechargeAmount) +
        Number(formData.handlingFee);
    }

    const newService = { type, amount };
    setServices([...services, newService]);
  };

  const total = services.reduce((sum, s) => sum + s.amount, 0);
  const handlePayment = () => {
    const finalData = {
      services,
      total,
      payment: {
        method: paymentMethod,
        option: paymentOption,
      },
    };

    console.log("Payment Success", JSON.stringify(finalData, null, 2));

    setServices([]);
    setType("");
    setPaymentMethod("");
    setPaymentOption("");

    setFormData({
      rentAmount: "",
      maintenance: "",
      collegeFee: "",
      tuitionFee: "",
      rechargeType: "",
      rechargeAmount: "",
      handlingFee: "",
    });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h3 className="text-center mb-4">Payment App</h3>

        <div className="mb-3">
          <label className="form-label">Select Service</label>
          <select
            className="form-select"
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Select</option>
            <option value="rent">Rent</option>
            <option value="education">Education</option>
            <option value="recharge">Recharge</option>
          </select>
        </div>

        {type === "rent" && (
          <>
            <input
              className="form-control mb-3"
              name="rentAmount"
              placeholder="Rent Amount"
              onChange={handleChange}
            />
            <input
              className="form-control mb-3"
              value={formData.maintenance}
              readOnly
              placeholder="Maintenance (5%)"
            />
          </>
        )}

        {type === "education" && (
          <>
            <input
              className="form-control mb-3"
              name="collegeFee"
              placeholder="College Fee"
              onChange={handleChange}
            />
            <input
              className="form-control mb-3"
              name="tuitionFee"
              placeholder="Tuition Fee"
              onChange={handleChange}
            />
          </>
        )}

        {type === "recharge" && (
          <>
            <select
              className="form-select mb-3"
              name="rechargeType"
              onChange={handleChange}
            >
              <option value="">Select Type</option>
              <option value="wifi">WiFi</option>
              <option value="mobile">Mobile</option>
            </select>

            <input
              className="form-control mb-3"
              name="rechargeAmount"
              placeholder="Recharge Amount"
              onChange={handleChange}
            />

            <input
              className="form-control mb-3"
              value={formData.handlingFee}
              readOnly
              placeholder="Handling Fee (5%)"
            />
          </>
        )}

        <button className="btn btn-primary w-100 mb-3" onClick={addService}>
          Add Service
        </button>

        <h5>Services</h5>
        <ul className="list-group mb-3">
          {services.map((s, i) => (
            <li key={i} className="list-group-item d-flex justify-content-between">
              <span>{s.type}</span>
              <span>₹{s.amount}</span>
            </li>
          ))}
        </ul>

        <h5 className="text-end">Total: ₹{total}</h5>

        <hr />

        <h5>Payment</h5>

        <select
          className="form-select mb-3"
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="">Select Method</option>
          <option value="upi">UPI</option>
          <option value="card">Card</option>
          <option value="netbanking">NetBanking</option>
        </select>

        {paymentMethod === "upi" && (
          <select
            className="form-select mb-3"
            onChange={(e) => setPaymentOption(e.target.value)}
          >
            <option value="">Select UPI</option>
            <option value="gpay">GPay</option>
            <option value="phonepe">PhonePe</option>
          </select>
        )}

        {paymentMethod === "card" && (
          <select
            className="form-select mb-3"
            onChange={(e) => setPaymentOption(e.target.value)}
          >
            <option value="">Select Card</option>
            <option value="debit">Debit Card</option>
            <option value="credit">Credit Card</option>
          </select>
        )}

        {paymentMethod === "netbanking" && (
          <select
            className="form-select mb-3"
            onChange={(e) => setPaymentOption(e.target.value)}
          >
            <option value="">Select Bank</option>
            <option value="sbi">SBI</option>
            <option value="hdfc">HDFC</option>
          </select>
        )}

        <button className="btn btn-success w-100" onClick={handlePayment}>
          Pay Now
        </button>
      </div>
    </div>
  );
}

export default App;