
import { useLocation ,useNavigate} from "react-router-dom";
import { useEffect } from "react";
function Token(){
    const location = useLocation();
    const patientName = location.state?.name || "N/A";
    const department = location.state?.department || "N/A";
    const token = location.state?.token || "N/A";
    const registrationTime = location.state?.registrationTime || new Date().toLocaleString();
    const navigate = useNavigate();

    useEffect(()=>{
        const timer = setTimeout(() => {
            navigate("/"); 
    }, 10000);
    return () => clearTimeout(timer);
    },[navigate]);
 return(
     <div className="token-container" >
        <div className="token-card">     
            <h2>Registration Successful</h2>
            <p><strong>Patient Name:</strong> {patientName}</p>
            <p><strong>Department:</strong> {department}</p>
            <p><strong>Token Number:</strong> {token}</p>
            <p><strong>Registration Time:</strong> {registrationTime}</p>
            <button onClick={() => window.print()}>Print Token</button>
        </div>
     </div>
    )
}
export default Token;