import { useState, useEffect } from "react";

function Admin() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/patients")
      .then((response) => response.json())
      .then((data) => {
        setPatients(data);
      })
      .catch((error) => console.error(error));
  }, []);

  const filteredPatients = patients.filter((patient) => {
  const matchesName =
    patient.name.toLowerCase().includes(search.toLowerCase());
  const matchesDepartment =
    departmentFilter === "" ||
    patient.department === departmentFilter;
  return matchesName && matchesDepartment;
});

  return (
    <div className="admin-container">
       <div className="admin-card">
      <h2>Admin Dashboard</h2>

      <p className="patient-count">Total Patients: {patients.length}</p>

<div className="filter-container">
<input
  type="text"
  placeholder="Search by Name"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

<select
  value={departmentFilter}
  onChange={(e) => setDepartmentFilter(e.target.value)}
>
  <option value="">All Departments</option>
  <option value="General Medicine">General Medicine</option>
  <option value="Cardiology">Cardiology</option>
  <option value="Orthopedics">Orthopedics</option>
  <option value="Dermatology">Dermatology</option>
  <option value="Pediatrics">Pediatrics</option>
</select>
</div>

      <table className="patient-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Name</th>
            <th>Age</th>
            <th>Department</th>
          </tr>
        </thead>

        <tbody>
          {filteredPatients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.token}</td>
              <td>{patient.name}</td>
              <td>{patient.age}</td>
              <td>{patient.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  
);
}

export default Admin;