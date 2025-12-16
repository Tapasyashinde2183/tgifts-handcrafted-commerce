import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Users,
  Lock,
  Edit,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "Tapasya Shinde",
    email: "tapasya@email.com",
    phone: "9876543210",
    dob: "1999-06-12",
    gender: "Female",
  });

  const [editing, setEditing] = useState(false);
  const [otpStep, setOtpStep] = useState(null); // "email" | "phone"
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState({
    email: true,
    phone: true,
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const sendOtp = (type) => {
    setOtpStep(type);
    setOtp("");
    // 🔐 API CALL GOES HERE
    // sendOtpToEmail() / sendOtpToPhone()
  };

  const verifyOtp = () => {
    if (otp.length === 6) {
      setVerified({ ...verified, [otpStep]: true });
      setOtpStep(null);
    }
  };

  return (
    <div className="bg-white text-gray-800">

      {/* ================= HEADER ================= */}
      <section className="bg-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-6 py-14 text-center">
          <User className="mx-auto mb-4" size={36} />
          <h1 className="text-3xl font-bold">Account Settings</h1>
          <p className="mt-2 text-white/90">
            Manage your personal information securely
          </p>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="max-w-4xl mx-auto px-6 py-16 space-y-10">

        {/* Profile Card */}
        <div className="border rounded-3xl p-8 space-y-6">

          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Profile Details</h2>
            <button
              onClick={() => setEditing(!editing)}
              className="flex items-center gap-2 text-pink-600 text-sm"
            >
              <Edit size={16} /> {editing ? "Cancel" : "Edit"}
            </button>
          </div>

          {/* Name */}
          <Field
            label="Full Name"
            icon={User}
            name="name"
            value={profile.name}
            editable={editing}
            onChange={handleChange}
          />

          {/* Email */}
          <VerifyField
            label="Email Address"
            icon={Mail}
            name="email"
            value={profile.email}
            verified={verified.email}
            editable={editing}
            onChange={handleChange}
            onVerify={() => sendOtp("email")}
          />

          {/* Phone */}
          <VerifyField
            label="Mobile Number"
            icon={Phone}
            name="phone"
            value={profile.phone}
            verified={verified.phone}
            editable={editing}
            onChange={handleChange}
            onVerify={() => sendOtp("phone")}
          />

          {/* DOB */}
          <Field
            label="Date of Birth"
            icon={Calendar}
            type="date"
            name="dob"
            value={profile.dob}
            editable={editing}
            onChange={handleChange}
          />

          {/* Gender */}
          <Field
            label="Gender"
            icon={Users}
            name="gender"
            value={profile.gender}
            editable={editing}
            onChange={handleChange}
          />

          {editing && (
            <div className="pt-4">
              <button className="px-8 py-3 bg-pink-600 text-white rounded-full">
                Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Reset Password */}
        <div className="border rounded-3xl p-8">
          <h2 className="text-xl font-semibold mb-4">
            Security
          </h2>
          <button className="flex items-center gap-2 px-6 py-3 border border-pink-600 text-pink-600 rounded-full">
            <Lock size={16} /> Reset Password
          </button>
        </div>
      </section>

      {/* ================= OTP MODAL ================= */}
      {otpStep && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-8 w-full max-w-sm">
            <ShieldCheck className="mx-auto text-pink-600 mb-4" size={36} />
            <h3 className="text-lg font-semibold text-center">
              Verify {otpStep === "email" ? "Email" : "Mobile"}
            </h3>

            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              className="mt-6 w-full border rounded-xl px-4 py-3 text-center tracking-widest"
            />

            <button
              onClick={verifyOtp}
              className="w-full mt-6 bg-pink-600 text-white py-3 rounded-full"
            >
              Verify
            </button>

            <button
              onClick={() => setOtpStep(null)}
              className="w-full mt-3 text-sm text-gray-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

/* ================= COMPONENTS ================= */

function Field({ label, icon: Icon, value, editable, onChange, name, type = "text" }) {
  return (
    <div>
      <label className="text-sm text-gray-500">{label}</label>
      <div className="flex items-center gap-3 mt-2">
        <Icon size={18} className="text-gray-400" />
        <input
          type={type}
          name={name}
          value={value}
          disabled={!editable}
          onChange={onChange}
          className="flex-1 border rounded-xl px-4 py-2 disabled:bg-gray-50"
        />
      </div>
    </div>
  );
}

function VerifyField({
  label,
  icon: Icon,
  value,
  verified,
  editable,
  onChange,
  onVerify,
  name,
}) {
  return (
    <div>
      <label className="text-sm text-gray-500">{label}</label>
      <div className="flex items-center gap-3 mt-2">
        <Icon size={18} className="text-gray-400" />
        <input
          name={name}
          value={value}
          disabled={!editable}
          onChange={onChange}
          className="flex-1 border rounded-xl px-4 py-2 disabled:bg-gray-50"
        />
        {verified ? (
          <CheckCircle className="text-green-600" size={20} />
        ) : (
          editable && (
            <button
              onClick={onVerify}
              className="text-sm text-pink-600"
            >
              Verify
            </button>
          )
        )}
      </div>
    </div>
  );
}
