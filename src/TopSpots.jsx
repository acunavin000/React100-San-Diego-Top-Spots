import TopSpot from "./TopSpot";

const TopSpots = ({ spots }) => {
  return (
    <div data-testid="topspots">
      {spots.map((spot, index) => (
        <TopSpot
          key={index}
          name={spot.name}
          description={spot.description}
          location={spot.location}
        />
      ))}
    </div>
  );
};

export default TopSpots;
