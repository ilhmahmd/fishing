import { useNavigate } from 'react-router-dom';
import { BoatRentalSection } from '../components/sections/BoatRentalSection';

export function BoatsPage() {
  const navigate = useNavigate();

  return (
    <main>
      <BoatRentalSection onSelectBoat={() => navigate('/booking')} />
    </main>
  );
}
