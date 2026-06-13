import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    <div className="card">
      <div className="top">
        <img src={props.logo}></img>
        <button>
          <Bookmark size={15} />
        </button>
      </div>
      <div className="center">
        <h4>{props.workMode}</h4>
        <h3>
          {props.company}
          <span> {props.posted}</span>
        </h3>
        <h2>{props.position}</h2>
        <div className="tag">
          <h4>{props.type}</h4>
          <h4>{props.level} Level</h4>
        </div>
      </div>
      <div className="bottom">
        <div>
          <h3>{props.salary}</h3>
          <p>{props.location}</p>
        </div>
        <button>Apply Now</button>
      </div>
    </div>
  );
};

export default Card;
