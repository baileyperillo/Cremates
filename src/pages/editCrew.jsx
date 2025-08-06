import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../client';


//updating/editing crewmate
const EditCrew = () => {
  const { id } = useParams();
  const [crewmate, setCrewmate] = useState({
    name: '',
    color: '',
    speed: 0
  });

  // Fetch the crewmate to edit
  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data, error } = await supabase
        .from('crewmates')
        .select()
        .eq('id', id)
        .single(); // get one row only

      if (error) console.error('Error fetching crewmate:', error);
      else setCrewmate(data);
    };

    fetchCrewmate();
  }, [id]);

 

  // Submit update
  const updateCrewmate = async (event) => {
    event.preventDefault();

    await supabase
      .from('crewmates')
      .update({
        name: crewmate.name,
        color: crewmate.color,
        speed: crewmate.speed
      })
      .eq('id', id);

    window.location = '/';
  };

  // Delete crewmate
  const deleteCrewmate = async (event) => {
    event.preventDefault();

    await supabase
      .from('crewmates')
      .delete()
      .eq('id', id);

    window.location = '/';
  };

   // Handle form input changes
  const handleChange = (event) => {
    setCrewmate({ ...crewmate, [event.target.name]: event.target.value });
  };

  return (
    <div className="editpage">
      <h2>Edit Crewmate</h2>
      <form>
        <label>Name: </label>
        <input
          type="text"
          name="name"
          value={crewmate.name}
          onChange={handleChange}
        />

        <label>Color: </label>
        <input
          type="text"
          name="color"
          value={crewmate.color}
          onChange={handleChange}
        />

        <label>Speed: </label>
        <input
          type="number"
          name="speed"
          value={crewmate.speed}
          onChange={handleChange}
        />

        <input type="submit" value="Submit" onClick={updateCrewmate} className = "edit-btn"/>
        <button onClick={deleteCrewmate} className = "delete-btn">Delete</button>
      </form>
    </div>
  );
};

export default EditCrew;
