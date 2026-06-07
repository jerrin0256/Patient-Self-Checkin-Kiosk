import { useNavigate } from 'react-router-dom';

function Welcome() {
  const navigate = useNavigate();

  return (

     <div className="welcome-container">
      <div className="card shadow-lg welcome-card">
      <h2>Welcome to the Hospital!</h2>

      <button onClick={()=> navigate("/register")}> 
        <span>Start Check In</span>
      </button>
    </div>
    </div>
  );
}

export default Welcome;

