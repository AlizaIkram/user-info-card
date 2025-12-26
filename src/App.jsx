// App.jsx
import React from "react";
import "./App.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function App() {
  const user = {
    name: "Aliza Ikram",
    bio: "Frontend developer | React enthusiast | Learning new technologies every day",
    phone: +923367628652,
    email: "aliza@example.com",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE50XUNVmCwLBsiboW_ezv-O6FK2KRmh38SQ&s", // replace later with a graphical female avatar
    github: "https://github.com/alizaikram",
    linkedin: "https://linkedin.com/in/alizaikram",
  };

  return (
    <div className="App">
      <UserCard 
        name={user.name}
        bio={user.bio}
        phone={user.phone}
        email={user.email}
        avatar={user.avatar}
        github={user.github}
        linkedin={user.linkedin}
      />
    </div>
  );
}

function UserCard({ name, bio, phone, email, avatar, github, linkedin }) {
  return (
    <div className="card">
      <img src={avatar} alt="avatar" className="avatar" />
      <h2>{name}</h2>
      <p className="bio">{bio}</p>
      <p>Phone: {phone}</p>
      <p>Email: {email}</p>
      <div className="socials">
        <a href={github} target="_blank" rel="noopener noreferrer">
          <FaGithub />
        </a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">
          <FaLinkedin />
        </a>
      </div>
    </div>
  );
}

export default App;
