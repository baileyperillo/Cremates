import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../client';

const CrewmateDetail = () => {
  const { id } = useParams();
  const [crewmate, setCrewmate] = useState(null);

  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data, error } = await supabase
        .from('crewmates')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error("Error fetching crewmate:", error);
      } else {
        setCrewmate(data);
      }
    };

    fetchCrewmate();
  }, [id]);

  if (!crewmate) return <p>Loading...</p>;

  return (
    <div>
      <h2>{crewmate.name}</h2>
      <p>Color: {crewmate.color}</p>
      <p>Speed: {crewmate.speed}</p>
      <p>Sus Level: {crewmate.susLevel}</p>
      {/* Any other details */}
      <Link to={`/edit/${crewmate.id}`}>
        <button>Edit Crewmate</button>
      </Link>
    </div>
  );
};

export default CrewmateDetail;
