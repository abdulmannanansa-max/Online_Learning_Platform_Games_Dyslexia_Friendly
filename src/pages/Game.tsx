import React from 'react';
import { useLocation } from 'react-router-dom';

const Game: React.FC = () => {
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const moduleParam = searchParams.get('module') || '';
  const modeParam = searchParams.get('mode') || '';

  const src = `/game/Math_Shooter_Game/index.html?module=${encodeURIComponent(moduleParam)}&mode=${encodeURIComponent(modeParam)}`;

  return (
    <div className="h-[calc(100vh-4rem)] bg-black">
      <iframe
        title="Game"
        src={src}
        className="w-full h-full border-0"
        allowFullScreen
      />
    </div>
  );
};

export default Game;


