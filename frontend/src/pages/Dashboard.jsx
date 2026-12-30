
import { useEffect, useState } from "react";
import apiRequest from "../services/api";

import AddApplication from "../components/AddApplication";
import EditApplication from "../components/EditApplication";

function Dashboard({ onLogout }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // STATISTICS
  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selectedCount = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  // SEARCH AND FILTER
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.jobRole.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // FETCH APPLICATIONS
  const fetchApplications = async () => {
    try {
      const data = await apiRequest("/applications");
      setApplications(data.applications);
      setMessage("");
    } catch (error) {
  if (error.status === 401) {
    onLogout();
    return;
  }

  setMessage(error.message);
}finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // ADD CALLBACK
  const handleApplicationAdded = async () => {
    setShowForm(false);
    await fetchApplications();
  };

  // EDIT CALLBACK
  const handleApplicationUpdated = async () => {
    setEditingApplication(null);
    await fetchApplications();
  };

  // DELETE APPLICATION
  const handleDelete = async (applicationId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      await apiRequest(`/applications/${applicationId}`, {
        method: "DELETE",
      });

      await fetchApplications();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
  };

  if (loading) {
    return <h2>Loading applications...</h2>;
  }

  return (
    <div className="dashboard-layout">

      <aside className="sidebar">
        <h2 className="brand">ApplyTrack</h2>

        <nav className="sidebar-nav">
          <a href="#overview">Overview</a>
          <a href="#applications">Applications</a>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Track and manage your job applications.</p>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setEditingApplication(null);
              setShowForm(true);
            }}
          >
            + Add Application
          </button>
        </header>

        <section className="stats-section" id="overview">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{totalApplications}</h2>
          </div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>{appliedCount}</h2>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{interviewCount}</h2>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>{selectedCount}</h2>
          </div>

          <div className="stat-card">
            <p>Rejected</p>
            <h2>{rejectedCount}</h2>
          </div>
        </section>

        {showForm && (
          <section className="form-section">
            <AddApplication
              onApplicationAdded={handleApplicationAdded}
              onCancel={() => setShowForm(false)}
            />
          </section>
        )}

        {editingApplication && (
          <section className="form-section">
            <EditApplication
              application={editingApplication}
              onApplicationUpdated={handleApplicationUpdated}
              onCancel={() => setEditingApplication(null)}
            />
          </section>
        )}

        <section className="applications-section" id="applications">
          <div className="section-heading">
            <div>
              <h2>Your Applications</h2>
              <p>Keep track of your application progress.</p>
            </div>
          </div>

          <div className="filter-controls">
            <input
              type="text"
              placeholder="Search company or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {message && <p className="error-message">{message}</p>}

          {filteredApplications.length === 0 ? (
            <p className="empty-message">
              No matching applications found.
            </p>
          ) : (
            <div className="table-container">
              <table className="applications-table">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Application Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.companyName}</td>
                      <td>{app.jobRole}</td>
                      <td>{app.location}</td>
                      <td>
                        <span className={`status-badge status-${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        {new Date(app.applicationDate).toLocaleDateString()}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => {
                              setShowForm(false);
                              setEditingApplication(app);
                            }}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(app._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
