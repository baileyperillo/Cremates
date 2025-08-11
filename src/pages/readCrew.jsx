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

  // //used for creating summary pages for each crewmate
  // {crewmates.map((crewmate) => (
  //   <div key={crewmate.id}>
  //     <Link to={`/crew/${member.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
  //     {/* used to create a link to summary page */}
  //       <h3>{crewmate.name}</h3>
  //     </Link>
  //     <p>Color: {crewmate.color}</p>
  //     {/* other summary info */}
  //   </div>
  // ))}


  return (

    <div>
      <h2 align="center">Summary of Crewmates</h2>
      <div className = "listSection">
        <ul>
          {crewmates.map((member) => (
            <li key={member.id} style={{ marginBottom: 12 }}>
              {/* make sure the route path matches your router: /crewmate/:id */}
              <Link to={`/crewmate/${member.id}`} style={{ fontWeight: 'bold' }}>
                {member.name}
              </Link>
              <div>
                Color: {member.color} · Speed: {member.speed}
                {/* optional edit link */}
                {' '}<Link to={`/edit/${member.id}`}><button>Edit</button></Link>
              </div>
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
