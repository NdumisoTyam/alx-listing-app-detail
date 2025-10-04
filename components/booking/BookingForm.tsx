import React, { useState, ChangeEvent, FormEvent } from "react";

type BookingFormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormState>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Replace this with real payment integration or API call
    console.log("Submitting booking with data:", formData);

    alert("Booking submitted! We will process your payment shortly.");
    // Optionally reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      street: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    });
  };

  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Contact Details</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block">First Name</label>
            <input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              type="text"
              required
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label className="block">Last Name</label>
            <input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              type="text"
              required
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block">Email</label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              required
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label className="block">Phone Number</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              type="tel"
              required
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>

        {/* Payment Information */}
        <h2 className="text-xl font-semibold mt-6 mb-4">Payment Information</h2>
        <div>
          <label className="block">Card Number</label>
          <input
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            type="text"
            required
            placeholder="1234 5678 9012 3456"
            className="border p-2 w-full mt-2"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block">Expiration Date</label>
            <input
              name="expiry"
              value={formData.expiry}
              onChange={handleChange}
              type="text"
              required
              placeholder="MM/YY"
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label className="block">CVV</label>
            <input
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              type="text"
              required
              placeholder="123"
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>

        {/* Billing Address */}
        <h2 className="text-xl font-semibold mt-6 mb-4">Billing Address</h2>
        <div>
          <label className="block">Street Address</label>
          <input
            name="street"
            value={formData.street}
            onChange={handleChange}
            type="text"
            required
            className="border p-2 w-full mt-2"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block">City</label>
            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
              type="text"
              required
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label className="block">State</label>
            <input
              name="state"
              value={formData.state}
              onChange={handleChange}
              type="text"
              required
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block">Zip Code</label>
            <input
              name="zip"
              value={formData.zip}
              onChange={handleChange}
              type="text"
              required
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label className="block">Country</label>
            <input
              name="country"
              value={formData.country}
              onChange={handleChange}
              type="text"
              required
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-3 rounded-md hover:bg-green-600 transition"
        >
          Confirm & Pay
        </button>
      </form>
    </div>
  );
};

export default BookingForm;