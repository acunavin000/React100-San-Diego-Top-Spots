const TopSpot = ({ name, description, location }) => {
  const mapUrl = `https://maps.google.com/?q=${location[0]},${location[1]}`;

  return (
    <div data-testid="topspot" className="topspot">
      <h4>{name}</h4>
      <p>{description}</p>
      <a href={mapUrl} className="btn" target="_blank" rel="noreferrer">
        Open in Google Maps
      </a>
    </div>
  );
};

export default TopSpot;
