import { useEffect, useState } from 'react';
import { supabase } from '../client';
import { Link } from 'react-router-dom';


//will be used to display all the crewmembers
const readCrew = () => {
    const [crewmates, setCrewmates] = useState([]);

    useEffect(() => {
    const fetchCrewmates = async () => {
    const { data, error } = await supabase
        .from('crewmates')
        .select()
         .order('created_at', { ascending: false }) //most recent shown first

    if (error) {
        console.error('Error fetching crewmates:', error);
    } else {
        setCrewmates(data);
    }
    };

    fetchCrewmates();
  }, []);

  //deleting crewmembers from summary
  const deleteCrewmate = async (id) => {
    const { error } = await supabase
      .from('crewmates')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting crewmate:', error);
    } else {
      // Re-fetch the updated list
      fetchCrewmates();
    }
  };



  return (

    <div>
      <h2 align="center">Summary of Crewmates</h2>
      <div className = "listSection">
        <ul>
          {crewmates.map((crewmate) => (
            <li key={crewmate.id} className = "summarywords">
              <strong>{crewmate.name}</strong> - {crewmate.color} - {crewmate.speed}
              <Link  to={`/edit/${crewmate.id}`}>
                <button className="edit-btn">Edit</button>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
    // <div>
    //   <h2>All Crewmates</h2>
    //   {crewmates.length === 0 ? (
    //     <p>No crewmates found.</p>
    //   ) : (
    //     <ul>
    //       {crewmates.map((crewmate) => (
    //         <li key={crewmate.id}>
    //           <strong>{crewmate.name}</strong> – Color: {crewmate.color}, Speed: {crewmate.speed}
    //         </li>
    //       ))}
    //     </ul>
    //   )}
    //</div>
  
};

export default readCrew;
