import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Register() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [department, setDepartment] = useState("");
  const [nameError, setNameError] = useState("");
  const [ageError, setAgeError] = useState("");
  const [mobileError, setMobileError] = useState("");
  const [departmentError, setDepartmentError] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  async function handleSubmit(e) {
    e.preventDefault();

    let isValid = true;

    setNameError("");
    setAgeError("");
    setMobileError("");
    setDepartmentError("");

    if(name.trim() === ""){
      setNameError("Name is required");
      isValid = false;
    }
    
    if(age ===""){
     setAgeError("Age is required");
     isValid =false;
    }else if(Number(age) < 1 || Number(age) > 120){
      setAgeError("Age must be between 1 and 120");
      isValid =false;
    }

    if(mobile.trim() === ""){
      setMobileError("Mobile number is required");
      isValid =false;
    }else if (mobile.length !== 10){
      setMobileError("Mobile number must be 10 digits");
      isValid = false;
    }
    if(department === ""){
      setDepartmentError("Please select a department");
      isValid = false;
    }
    if(!isValid){
      return;
    }
    const formData = {
  name,
  age: Number(age),
  gender,
  mobile,
  address,
  department,
};
setLoading(true);

try {
  const response = await fetch("http://localhost:8000/patients", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });
  const data = await response.json();
  alert("Registered Successfully");

  setLoading(false);

  navigate("/token", {
    state: {
      token: data.token,
      name: name,
      department: department,
    },
  });

} catch (error) {
  setLoading(false);
  console.error("Error:", error);
}

  }

  return (
    <div className="register-container">
        <div className="register-card">
      <h2>Patient Registration</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Full Name:
          <input type="text" value={name}onChange={(e) => setName(e.target.value)}/>
          {nameError && <p className="error">{nameError}</p>}
        </label>
        
        <label>
          Age:
          <input type="number" value={age}onChange={(e) => setAge(e.target.value)}/>
          {ageError && <p className="error">{ageError}</p>}
        </label>
        
        <label> Gender: 
          <select value={gender} onChange={(e) => setGender(e.target.value)} > 
            <option value="">Select Gender</option> 
            <option value="Male">Male</option> 
            <option value="Female">Female</option> 
            <option value="Other">Other</option> 
            </select> 
            </label>
        
        <label>
          Mobile Number:
          <input type="text" value={mobile}onChange={(e) => setMobile(e.target.value)}/>
          {mobileError && <p className="error">{mobileError}</p>}
        </label>

        <label>
          Address:
          <textarea value={address}onChange={(e) => setAddress(e.target.value)}/>
        </label>

        <label>
          Department:
            <select value={department}onChange={(e) => setDepartment(e.target.value)}>
            <option value="">Select Department</option>
            <option value="General Medicine">General Medicine</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Orthopedics">Orthopedics</option>
            <option value="Dermatology">Dermatology</option>
            <option value="Pediatrics">Pediatrics</option>
          </select>
          {departmentError && <p className="error">{departmentError}</p>}
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
    </div>
  );
}
export default Register;