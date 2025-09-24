import React from "react";

function RecommendationCard({ internship }) {
  return (
    <div className="recommend-card">
      <h3>{internship.title}</h3>
      <p>{internship.location}</p>
      <p>{internship.description}</p>
      <button>Apply</button>
    </div>
  );
}

export default RecommendationCard;
