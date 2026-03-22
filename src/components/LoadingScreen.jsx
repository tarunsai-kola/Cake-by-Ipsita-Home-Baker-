import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingScreen = ({ progress }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'var(--bg-color)',
      zIndex: 'var(--z-loading)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      transition: 'opacity 0.6s ease',
    }}>
      <h1 style={{
        fontSize: '2rem',
        fontWeight: 600,
        letterSpacing: '0.1em',
        marginBottom: '2rem',
        color: '#fff',
      }}>
        CAKE BY IPSITA
      </h1>
      
      <div style={{
        width: '300px',
        height: '4px',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: '2px',
        overflow: 'hidden',
        marginBottom: '1rem',
      }}>
        <div style={{
          width: `${progress}%`,
          height: '100%',
          backgroundColor: 'var(--accent-color, #fff)',
          transition: 'width 0.1s linear',
        }} />
      </div>
      
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        color: 'var(--text-secondary)',
        fontSize: '0.875rem',
        letterSpacing: '0.05em',
      }}>
        <Loader2 size={16} className="animate-spin" style={{ animation: 'spin 2s linear infinite' }} />
        <span>Loading {Math.round(progress)}%</span>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
