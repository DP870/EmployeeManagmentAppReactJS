import { useEffect, useState } from "react";

function App() {
  const [locations, setLocations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [locInput, setLocInput] = useState({ city: "", state: "", country: "" });
  const [deptInput, setDeptInput] = useState({ deptName: "", budget: 0, locationId: "" });
  const [empInput, setEmpInput] = useState({ 
    empName: "", email: "", phone: "", salary: 0, 
    hireDate: "", status: "ACTIVE", deptId: "", managerId: "" 
  });
  useEffect(() => {
    fetchAll();
  }, []);
  const fetchAll = () => {
    fetch("http://localhost:8080/api/locations").then(res => res.json()).then(setLocations);
    fetch("http://localhost:8080/api/departments").then(res => res.json()).then(setDepartments);
    fetch("http://localhost:8080/api/employees").then(res => res.json()).then(setEmployees);
  };

  //CRUD
  const handleCreate = async (url, body) => {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    fetchAll();
  };

  //Delete
  const handleDelete = async (url) => {
    await fetch(url, { method: "DELETE" });
    fetchAll();
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif", backgroundColor: "#f9f9f9" }}>
      <h1>EMS Admin Dashboard</h1>
      <hr />

      {/* --- LOCATION SECTION --- */}
      <section style={{ marginBottom: "40px" }}>
        <h2>1. Locations (CRUD)</h2>
        <div style={{ background: "#fff", padding: "15px", border: "1px solid #ddd" }}>
          <input placeholder="City" onChange={e => setLocInput({...locInput, city: e.target.value})} />
          <input placeholder="State" onChange={e => setLocInput({...locInput, state: e.target.value})} />
          <input placeholder="Country" onChange={e => setLocInput({...locInput, country: e.target.value})} />
          <button onClick={() => handleCreate("http://localhost:8080/api/locations", locInput)}>Add Location</button>
        </div>
        <ul>
          {locations.map(l => (
            <li key={l.locationId}>
              {l.city} ({l.state}) - <button onClick={() => handleDelete(`http://localhost:8080/api/locations/${l.locationId}`)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      {/* --- DEPARTMENT SECTION --- */}
      <section style={{ marginBottom: "40px" }}>
        <h2>2. Departments (CRUD)</h2>
        <div style={{ background: "#fff", padding: "15px", border: "1px solid #ddd" }}>
          <input placeholder="Dept Name" onChange={e => setDeptInput({...deptInput, deptName: e.target.value})} />
          <input type="number" placeholder="Budget" onChange={e => setDeptInput({...deptInput, budget: e.target.value})} />
          <input placeholder="Location ID" onChange={e => setDeptInput({...deptInput, locationId: e.target.value})} />
          <button onClick={() => handleCreate("http://localhost:8080/api/departments", deptInput)}>Add Dept</button>
        </div>
        <ul>
          {departments.map(d => (
            <li key={d.deptId}>
              {d.deptName} - Budget: ${d.budget} - <button onClick={() => handleDelete(`http://localhost:8080/api/departments/${d.deptId}`)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
      /* --- EMPLOYEE SECTION --- */
      <section>
        <h2>3. Employees (CRUD)</h2>
        <div style={{ background: "#fff", padding: "15px", border: "1px solid #ddd", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <input placeholder="Full Name" onChange={e => setEmpInput({...empInput, empName: e.target.value})} />
          <input placeholder="Email" onChange={e => setEmpInput({...empInput, email: e.target.value})} />
          <input placeholder="Phone" onChange={e => setEmpInput({...empInput, phone: e.target.value})} />
          <input type="number" placeholder="Salary" onChange={e => setEmpInput({...empInput, salary: e.target.value})} />
          <input type="date" onChange={e => setEmpInput({...empInput, hireDate: e.target.value})} />
          <select onChange={e => setEmpInput({...empInput, status: e.target.value})}>
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
          </select>
          <input placeholder="Dept ID" onChange={e => setEmpInput({...empInput, deptId: e.target.value})} />
          <input placeholder="Manager ID (Optional)" onChange={e => setEmpInput({...empInput, managerId: e.target.value})} />
          <button style={{ gridColumn: "span 2" }} onClick={() => handleCreate("http://localhost:8080/api/employees", empInput)}>Register Employee</button>
        </div>

        <table border="1" width="100%" style={{ marginTop: "20px", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#eee" }}>
              <th>ID</th><th>Name</th><th>Email</th><th>Salary</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.empId}>
                <td>{emp.empId}</td>
                <td>{emp.empName}</td>
                <td>{emp.email}</td>
                <td>${emp.salary}</td>
                <td>{emp.status}</td>
                <td><button onClick={() => handleDelete(`http://localhost:8080/api/employees/${emp.empId}`)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;