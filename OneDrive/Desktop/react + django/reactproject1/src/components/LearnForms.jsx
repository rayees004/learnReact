import { useState } from "react";

const LearnForms = () => {
  // const [fistName, setFirstName]=useState("")
  // const [lastName, setlastName]=useState("")

  // const handleFistName = (e)=>{
  //   setFirstName(e.target.value)
  // }
  // const handleLastName =(e)=>{
  //   setlastName(e.target.value)
  // }

  const [formData, setFormdata] = useState({ firstName: "", lastName: "" });

  const handleChange = (e) => {
    setFormdata({ ...formData,[e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e)=>{
    e.preventDefault()
    console.log("form Submited :", formData)
  }

  return (
    <>
      {/* <h1>LearnForms</h1>
    <form action="">
      Fist Name: <input type="text" name="firstName" onChange={handleFistName} value={fistName}/>
      <br /><br />
      Last Name: <input type="text" name='lastName' onChange={handleLastName} value={lastName} />
    </form> */}

      <h1>LearnForms</h1>
      <form action="" onSubmit={handleFormSubmit}>
        Fist Name:{" "}
        <input type="text" name="firstName" onChange={handleChange} value={formData.firstName}/>
        <br />
        <br />
        Last Name:{" "}
        <input type="text" name="lastName"  onChange={handleChange} value={formData.lastName}/>

       <input type="submit" value="Submit" />
      </form>
    </>
  );
};

export default LearnForms;
