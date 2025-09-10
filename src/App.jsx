import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import { FaRegSave } from "react-icons/fa";
import { GrPowerReset } from "react-icons/gr";
import { GiTakeMyMoney } from "react-icons/gi";
const PaymentsSupplier = () => {
  return (
    <div className="container mt-4">
      <h3 className="mb-4"><span className="me-2"><GiTakeMyMoney /></span>Supplier Payment</h3>
      <form className="row g-3">
        {/* Supplier */}
        <div className="col-md-6">
          <label className="form-label">Supplier <span className="text-danger">*</span></label>
          <select className="form-select bg-light">
            <option value="">-- Select Supplier --</option>
            <option value="sup1">Tata Distributors</option>
            <option value="sup2">Reliance Wholesale</option>
            <option value="sup3">Sharma Suppliers</option>
          </select>
        </div>

        {/* Date */}
        <div className="col-md-6">
          <label className="form-label">Date <span className="text-danger">*</span></label>
          <input type="date" className="form-control bg-light" />
        </div>

        {/* Amount */}
        <div className="col-md-6">
          <label className="form-label">Amount (₹) <span className="text-danger">*</span></label>
          <div className="input-group">
            <span className="input-group-text">₹</span>
            <input type="number" className="form-control bg-light" placeholder="Enter amount" />
          </div>
        </div>

        {/* Payment Mode */}
        <div className="col-md-6">
          <label className="form-label">Payment Mode <span className="text-danger">*</span></label>
          <select className="form-select bg-light">
            <option value="">-- Select Mode --</option>
            <option value="cash">Cash</option>
            <option value="upi">UPI</option>
            <option value="bank">Bank Transfer</option>
          </select>
        </div>

        {/* Reference No */}
        <div className="col-md-6">
          <label className="form-label">Reference No (UTR / Cheque)</label>
          <input type="text" className="form-control bg-light" placeholder="Enter reference no" />
        </div>

        {/* Purchase Invoice Adjust */}
        <div className="col-md-6">
          <label className="form-label">Purchase Invoice to Adjust</label>
          <select className="form-select bg-light">
            <option value="">-- Optional --</option>
            <option value="pur1">PUR-2001</option>
            <option value="pur2">PUR-2002</option>
            <option value="pur3">PUR-2003</option>
          </select>
        </div>

        {/* Notes */}
        <div className="col-12">
          <label className="form-label">Notes</label>
          <textarea className="form-control bg-light" rows="2" placeholder="Enter notes"></textarea>
        </div>

        {/* Buttons */}
        <div className="col-12 d-flex gap-2">
          <button
            type="button"
            className="btn btn-primary px-4 d-flex align-items-center justify-content-center"
          >
            <span className="text-warning me-2 d-flex align-items-center">
              <FaRegSave />
            </span>
            Save Payment
          </button>
          <button type="reset" className="btn btn-secondary px-4 d-flex align-items-center justify-content-center">
            <span className="text-light me-2 d-flex align-items-center"><GrPowerReset /></span>Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentsSupplier;
