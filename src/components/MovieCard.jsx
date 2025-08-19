import React, { useState } from 'react';

function MovieCard({ movie }) {
  const [showSynopsis, setShowSynopsis] = useState(false);
  const imageUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=Sem+Imagem';

  return (
    <div className="card">
      <img src={imageUrl} alt={movie.Title} />
      <div className="card-content">
        <h3>{movie.Title}</h3>
        <p>Ano: {movie.Year}</p>
        <p>Tipo: {movie.Type}</p>

        <button 
          onClick={() => setShowSynopsis(!showSynopsis)} 
          style={{
            marginTop: '10px',
            padding: '6px 10px',
            backgroundColor: '#2980b9',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {showSynopsis ? 'Esconder Sinopse' : 'Ver Sinopse'}
        </button>

        {showSynopsis && (
          <p style={{ marginTop: '10px', fontSize: '0.9rem', color: '#ccc' }}>
            {movie.Plot ? movie.Plot : 'Sinopse não disponível.'}
          </p>
        )}
      </div>
    </div>
  );
}

export default MovieCard;
