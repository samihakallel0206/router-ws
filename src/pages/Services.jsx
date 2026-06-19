import { Link, Outlet } from "react-router-dom";

const Services = () => {
  return (
    <div className="page">
     
      <div  style={{display:"flex", justifyContent:"space-around"}}>
      <div>
        <Link to="/services/users">Users</Link>
        <br />
        <Link to="/services/settings">Settings</Link>
      </div>
      <div> 
        <Outlet /> 
        {/* <h1>Services....</h1>
        <img
          src="https://images.unsplash.com/photo-1605152276897-4f618f831968?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="services"
          width={250}
        /> */}
      </div>
     
    </div>
    </div>
  );
};

export default Services;
