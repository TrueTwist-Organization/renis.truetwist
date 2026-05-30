import React from 'react';

const ThreeBackground = () => {
  return (
    <div 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0,
        bottom: 0,
        zIndex: -10, 
        background: 'linear-gradient(135deg, #0a0a0a 0%, #0d1f20 50%, #0a0a0a 100%)', 
        pointerEvents: 'none' 
      }} 
    />
  );
};

export default ThreeBackground;
