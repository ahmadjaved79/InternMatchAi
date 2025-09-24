import React from "react";
import Navbar from "../components/Navbar";
import Profile from "../components/Profile";
import RecommendationCard from "../components/RecommendationCard";

const mockRecommendations = [
  { title: "Software Intern", location: "Delhi", description: "AI-based internship in software development." },
  { title: "Content Writer", location: "Hyderabad", description: "Work on education outreach projects." },
  { title: "Data Analyst", location: "Mumbai", description: "Assist in analyzing government internship data." }
];

function Home() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <Profile />
        <h2>AI Recommended Internships</h2>
        <div className="recommend-list">
          {mockRecommendations.map((intern, idx) => (
            <RecommendationCard key={idx} internship={intern} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
