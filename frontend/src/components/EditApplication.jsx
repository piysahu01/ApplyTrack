import { useState } from "react";
import apiRequest from "../services/api";

function EditApplication({ application, onApplicationUpdated, onCancel }) {
  const [formData, setFormData] = useState({
    companyName: application.companyName,
    jobRole: application.jobRole,
    location: application.location,
    status: application.status,
    notes: application.notes,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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

      await apiRequest(`/applications/${application._id}`, {
        method: "PUT",
        body: JSON.stringify(formData),
      });

      onApplicationUpdated();

    } catch (error) {
      setMessage(error.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Edit Application</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          placeholder="Company Name"
          required
        />

        <input
          name="jobRole"
          value={formData.jobRole}
          onChange={handleChange}
          placeholder="Job Role"
          required
        />

        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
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
          value={formData.notes}
          onChange={handleChange}
          placeholder="Notes"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Update Application"}
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default EditApplication;