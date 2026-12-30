import { useState } from "react";
import apiRequest from "../services/api";

function AddApplication({ onApplicationAdded, onCancel }) {
  const [formData, setFormData] = useState({
    companyName: "",
    jobRole: "",
    location: "",
    status: "Applied",
    notes: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      await apiRequest("/applications", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      onApplicationAdded();

    } catch (error) {
      setMessage(error.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Add New Application</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
          required
        />

        <input
          name="jobRole"
          placeholder="Job Role"
          value={formData.jobRole}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <textarea
          name="notes"
          placeholder="Additional Notes"
          value={formData.notes}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Application"}
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default AddApplication;