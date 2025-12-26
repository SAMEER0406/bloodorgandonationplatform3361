import React, { useState, useEffect } from "react";
import {
  Heart,
  Droplet,
  Users,
  Bell,
  Plus,
  Calendar,
  MapPin,
  Phone,
  Activity,
} from "lucide-react";

const BloodOrganDonationPlatform = () => {
  // navigation + storage states
  const [activeTab, setActiveTab] = useState("home");
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);

  // search filters
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBloodType, setFilterBloodType] = useState("");
  const [filterOrgan, setFilterOrgan] = useState("");

  // form data
  const [formData, setFormData] = useState({
    name: "",
    bloodType: "",
    organs: [],
    location: "",
    phone: "",
    email: "",
  });
  const [requestForm, setRequestForm] = useState({
    type: "blood",
    bloodType: "",
    organNeeded: "",
    urgency: "moderate",
    hospital: "",
    location: "",
    units: 1,
  });

  const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
  const organTypes = ["Heart", "Kidney", "Liver", "Lungs", "Pancreas", "Cornea"];
  const urgencyLevels = ["critical", "high", "moderate", "low"];

  // Load saved donors/requests from localStorage
  useEffect(() => {
    const savedDonors = JSON.parse(localStorage.getItem("donors")) || [];
    const savedRequests = JSON.parse(localStorage.getItem("requests")) || [];
    setDonors(savedDonors);
    setRequests(savedRequests);
  }, []);

  // Save donors/requests automatically
  useEffect(() => {
    localStorage.setItem("donors", JSON.stringify(donors));
    localStorage.setItem("requests", JSON.stringify(requests));
  }, [donors, requests]);

  // urgency color map
  const getUrgencyColor = (urgency) => {
    const colors = {
      critical: "border-red-400 bg-red-50",
      high: "border-orange-400 bg-orange-50",
      moderate: "border-yellow-400 bg-yellow-50",
      low: "border-green-400 bg-green-50",
    };
    return colors[urgency] || "border-gray-300 bg-gray-50";
  };

  // Donor registration submit
  const handleDonorSubmit = () => {
    if (
      !formData.name ||
      !formData.bloodType ||
      !formData.location ||
      !formData.phone ||
      !formData.email
    ) {
      alert("Please fill all fields!");
      return;
    }
    const newDonor = {
      id: Date.now(),
      ...formData,
      status: "available",
      lastDonation: new Date().toISOString().split("T")[0],
    };
    setDonors((prev) => [...prev, newDonor]);
    alert("🎉 Donor registered successfully!");
    setFormData({
      name: "",
      bloodType: "",
      organs: [],
      location: "",
      phone: "",
      email: "",
    });
  };

  // Request submit
  const handleRequestSubmit = () => {
    if (requestForm.type === "blood" && !requestForm.bloodType) {
      alert("Please select blood type");
      return;
    }
    if (requestForm.type === "organ" && !requestForm.organNeeded) {
      alert("Please select organ");
      return;
    }
    if (!requestForm.hospital || !requestForm.location) {
      alert("Please fill in hospital and location");
      return;
    }
    const newReq = {
      id: Date.now(),
      ...requestForm,
      date: new Date().toISOString().split("T")[0],
    };
    setRequests((prev) => [...prev, newReq]);
    alert("🩸 Request submitted!");
    setRequestForm({
      type: "blood",
      bloodType: "",
      organNeeded: "",
      urgency: "moderate",
      hospital: "",
      location: "",
      units: 1,
    });
  };

  // filtered donors for search
  const filteredDonors = donors.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (filterBloodType && d.bloodType === filterBloodType) ||
      (filterOrgan && d.organs.includes(filterOrgan))
  );

  // ---------------- PAGES ----------------

  const HomePage = () => (
    <div className="p-6 text-center">
      <h1 className="text-4xl font-bold text-red-600 mb-4">Welcome to LifeLink</h1>
      <p className="text-gray-700 mb-8">
        Join our mission to connect blood and organ donors with people in need.  
        Every drop counts, every organ matters ❤️
      </p>

      {/* quick stats */}
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
        <div className="p-4 bg-white rounded-lg shadow border">
          <Droplet className="mx-auto text-red-500" />
          <h3 className="text-xl font-semibold">{donors.length}</h3>
          <p className="text-gray-600">Registered Donors</p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow border">
          <Bell className="mx-auto text-orange-500" />
          <h3 className="text-xl font-semibold">{requests.length}</h3>
          <p className="text-gray-600">Active Requests</p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow border">
          <Heart className="mx-auto text-pink-500" />
          <h3 className="text-xl font-semibold">Growing Network</h3>
          <p className="text-gray-600">Every life matters</p>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={() => setActiveTab("register")}
          className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600"
        >
          Become a Donor
        </button>
        <button
          onClick={() => setActiveTab("request")}
          className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300"
        >
          Request Blood/Organ
        </button>
      </div>
    </div>
  );

  const DonorsPage = () => (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Available Donors</h2>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by name or location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border p-2 rounded flex-1 min-w-[200px]"
        />
        <select
          value={filterBloodType}
          onChange={(e) => setFilterBloodType(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Blood Types</option>
          {bloodTypes.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
        <select
          value={filterOrgan}
          onChange={(e) => setFilterOrgan(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Organs</option>
          {organTypes.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>

      {filteredDonors.length === 0 ? (
        <p>No matching donors found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDonors.map((d) => (
            <div
              key={d.id}
              className="p-4 border bg-white rounded-lg shadow hover:shadow-md transition"
            >
              <h3 className="font-bold text-lg mb-1">{d.name}</h3>
              <p>Blood: {d.bloodType}</p>
              <p>Organs: {d.organs.length ? d.organs.join(", ") : "N/A"}</p>
              <p>Location: {d.location}</p>
              <p>Last Donation: {d.lastDonation}</p>
              <a
                href={`https://wa.me/${d.phone.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-center bg-red-500 text-white py-1 rounded hover:bg-red-600"
              >
                Contact Donor
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const RequestsPage = () => (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Active Requests</h2>
      {requests.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        requests.map((r) => (
          <div
            key={r.id}
            className={`p-4 mb-3 border-l-4 rounded ${getUrgencyColor(
              r.urgency
            )}`}
          >
            <h3 className="font-semibold text-lg">
              {r.type === "blood"
                ? `${r.bloodType} Blood Needed`
                : `${r.organNeeded} Organ Needed`}
            </h3>
            <p>Hospital: {r.hospital}</p>
            <p>Location: {r.location}</p>
            <p>Urgency: {r.urgency}</p>
            <p>Date: {r.date}</p>
          </div>
        ))
      )}
    </div>
  );

  const RegisterPage = () => (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Donor Registration</h2>
      <input
        type="text"
        placeholder="Full Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full border p-2 mb-2 rounded"
      />
      <select
        value={formData.bloodType}
        onChange={(e) => setFormData({ ...formData, bloodType: e.target.value })}
        className="w-full border p-2 mb-2 rounded"
      >
        <option value="">Select Blood Type</option>
        {bloodTypes.map((b) => (
          <option key={b}>{b}</option>
        ))}
      </select>

      <label className="block font-semibold mb-1">Organs you wish to donate:</label>
      <div className="flex flex-wrap gap-2 mb-2">
        {organTypes.map((org) => (
          <label key={org} className="flex items-center gap-1 text-sm">
            <input
              type="checkbox"
              checked={formData.organs.includes(org)}
              onChange={(e) => {
                if (e.target.checked)
                  setFormData({ ...formData, organs: [...formData.organs, org] });
                else
                  setFormData({
                    ...formData,
                    organs: formData.organs.filter((o) => o !== org),
                  });
              }}
            />
            {org}
          </label>
        ))}
      </div>

      <input
        type="text"
        placeholder="Location"
        value={formData.location}
        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
        className="w-full border p-2 mb-2 rounded"
      />
      <input
        type="tel"
        placeholder="Phone (include country code)"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        className="w-full border p-2 mb-2 rounded"
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        className="w-full border p-2 mb-2 rounded"
      />

      <button
        onClick={handleDonorSubmit}
        className="bg-red-500 text-white w-full py-2 rounded hover:bg-red-600"
      >
        Register
      </button>
    </div>
  );

  const RequestPage = () => (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Submit a Request</h2>
      <select
        value={requestForm.type}
        onChange={(e) => setRequestForm({ ...requestForm, type: e.target.value })}
        className="w-full border p-2 mb-2 rounded"
      >
        <option value="blood">Blood Request</option>
        <option value="organ">Organ Request</option>
      </select>

      {requestForm.type === "blood" ? (
        <select
          value={requestForm.bloodType}
          onChange={(e) =>
            setRequestForm({ ...requestForm, bloodType: e.target.value })
          }
          className="w-full border p-2 mb-2 rounded"
        >
          <option value="">Select Blood Type</option>
          {bloodTypes.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      ) : (
        <select
          value={requestForm.organNeeded}
          onChange={(e) =>
            setRequestForm({ ...requestForm, organNeeded: e.target.value })
          }
          className="w-full border p-2 mb-2 rounded"
        >
          <option value="">Select Organ</option>
          {organTypes.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      )}

      <select
        value={requestForm.urgency}
        onChange={(e) =>
          setRequestForm({ ...requestForm, urgency: e.target.value })
        }
        className="w-full border p-2 mb-2 rounded"
      >
        {urgencyLevels.map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Hospital Name"
        value={requestForm.hospital}
        onChange={(e) =>
          setRequestForm({ ...requestForm, hospital: e.target.value })
        }
        className="w-full border p-2 mb-2 rounded"
      />
            <input
        type="text"
        placeholder="Location"
        value={requestForm.location}
        onChange={(e) => setRequestForm({ ...requestForm, location: e.target.value })}
        className="w-full border p-2 mb-2 rounded"
      />
      <input
        type="number"
        placeholder="Units Required"
        value={requestForm.units}
        min={1}
        onChange={(e) => setRequestForm({ ...requestForm, units: Number(e.target.value) })}
        className="w-full border p-2 mb-4 rounded"
      />

      <button
        onClick={handleRequestSubmit}
        className="bg-red-500 text-white w-full py-2 rounded hover:bg-red-600"
      >
        Submit Request
      </button>
    </div>
  );

  // ---------------- MAIN RENDER ----------------
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="font-bold text-xl text-red-600">LifeLink</h1>
        <div className="flex gap-4">
          <button onClick={() => setActiveTab("home")} className="hover:text-red-600">
            Home
          </button>
          <button onClick={() => setActiveTab("donors")} className="hover:text-red-600">
            Donors
          </button>
          <button onClick={() => setActiveTab("requests")} className="hover:text-red-600">
            Requests
          </button>
          <button onClick={() => setActiveTab("register")} className="hover:text-red-600">
            Register
          </button>
          <button onClick={() => setActiveTab("request")} className="hover:text-red-600">
            Request
          </button>
        </div>
      </nav>

      {/* Page content */}
      <main className="py-6">
        {activeTab === "home" && <HomePage />}
        {activeTab === "donors" && <DonorsPage />}
        {activeTab === "requests" && <RequestsPage />}
        {activeTab === "register" && <RegisterPage />}
        {activeTab === "request" && <RequestPage />}
      </main>
    </div>
  );
};

export default BloodOrganDonationPlatform;
