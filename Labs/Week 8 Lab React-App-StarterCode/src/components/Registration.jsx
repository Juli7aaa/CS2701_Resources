import { useState } from "react";

export default function Registration() {
  // One state object holds every field in the form
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    repPassword: "",
    buyer: false,
    seller: false,
    tos: false
  });

  // Runs on every keystroke or tick and updates the matching field in state
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  // Checks the values stored in state (no refs needed)
  const validateForm = () => {
    if (!form.name || !form.email || !form.password || !form.repPassword) {
      alert("Please fill in all text fields.");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      alert("Invalid e-mail address. Please enter your e-mail again.");
      return false;
    }
    if (form.password.length < 8) {
      alert("Password is too short. Please select another password");
      return false;
    }
    if (form.password !== form.repPassword) {
      alert("Passwords do not match. Please retry");
      return false;
    }
    if (!form.buyer && !form.seller) {
      alert("Please check at least one checkbox to select being a seller or a buyer in the system.");
      return false;
    }
    if (!form.tos) {
      alert("Please agree to the Terms and Conditions, and Privacy Policy.");
      return false;
    }
    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (validateForm()) {
      alert("Form submitted");
    }
  };

  // Work out strength from the password already in state (no new useState needed)
  function getStrength(password) {
    if (password === "") return "Enter a password";
    if (password.length < 8) return "Weak";
    const hasNumber = /[0-9]/.test(password);
    const hasCapital = /[A-Z]/.test(password);
    if (hasNumber && hasCapital) return "Strong";
    return "Medium";
  }

  const strength = getStrength(form.password);

  return (
    <form className="registration" noValidate onSubmit={handleSubmit}>
      <label className="labelText">Name: </label>
      <input type="text" className="inputText" name="name"
        value={form.name} onChange={handleChange} autoComplete="off" /><br /><br />

      <label className="labelText">Email:</label>
      <input type="email" className="inputText" name="email"
        value={form.email} onChange={handleChange} autoComplete="off" /><br /><br />

      <label className="labelText">Password:</label>
      <input type="password" className="inputText" name="password"
        value={form.password} onChange={handleChange} />
      {/* NEW: password strength shown as text, updates as you type */}
      <p aria-live="polite">Password strength: <strong>{strength}</strong></p>

      <label className="labelText">Re-type password:</label>
      <input type="password" className="inputText" name="repPassword"
        value={form.repPassword} onChange={handleChange} /><br /><br />

      <input type="checkbox" name="buyer" checked={form.buyer} onChange={handleChange} />
      <label>I want to buy produce directly from allotment owners.</label><br />

      <input type="checkbox" name="seller" checked={form.seller} onChange={handleChange} />
      <label>I want to sell produce from my allotment.</label><br /><br />

      <input type="checkbox" name="tos" checked={form.tos} onChange={handleChange} />
      <label>I agree to the Terms of Use and Privacy Policy.</label>
      <br /><br />

      <button type="submit">Submit</button>
    </form>
  );
}