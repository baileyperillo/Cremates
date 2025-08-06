import { useState } from 'react';
import { supabase } from '../client'; // adjust path if needed
//import './CreateCrew.css'; // reuse same styles

const CreateCrew = () => {
  const [crewmate, setCrewmate] = useState({
    name: '',
    speed: '',
    color: 'red'
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCrewmate((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const createCrewmate = async (event) => {
    event.preventDefault();

    const { data, error } = await supabase
      .from('crewmates')
      .insert({
        name: crewmate.name,
        speed: crewmate.speed,
        color: crewmate.color
      })
      .select();

    if (error) {
      console.error("Supabase error:", error); // ✅ this now uses the defined variable
    } else {
      console.log("Inserted successfully:", data);
      window.location = "/";
    }
  };


  return (
    <div className = "createPage">
      <img src = './src/images/options.png' alt ="options" width="300px" height="290px"></img>
      <form >
        <label htmlFor="name">Name: </label> <br />
        <input type="text" id="name" name="name" onChange={handleChange} /><br />
        <br />

        <label htmlFor="speed">Speed: </label><br />
        <input type="text" id="speed" name="speed" onChange={handleChange} /><br />
        <br />

        <label htmlFor="color">Color</label><br />
        <label htmlFor="color">Choose a color:</label><br />
        <select id="color" name="color" onChange={handleChange}>
          <option value="red">Red</option>
          <option value="brown">Brown</option>
          <option value="orange">Orange</option>
          <option value="yellow">Yellow</option>
          <option value="pink">Pink</option>
          <option value="purple">Purple</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="white">White</option>
          <option value="black">Black</option>
          

        </select>

        <br />

        <input type="submit" value="Submit" className="submit-btn" onClick={createCrewmate} />
      </form>
    </div>
  );
};

export default CreateCrew;
