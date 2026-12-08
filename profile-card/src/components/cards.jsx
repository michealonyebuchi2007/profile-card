// import React from "react";
import { CircleCheck, UserRound, Copy, Plus } from "lucide-react";

export const Cards = (props) => {
  return (
    <div className="card-container">

      <div className="image">
        <img src={props.ImgUrl} alt={props.Name} className="profile-image" />
      </div>

      <div className="card-info">
        <div className="top">
          <h3 className="name">{props.Name}</h3>
          <CircleCheck className="icon" />
        </div>
        <p className="specialty">
          {props.specialty} who focuses on {props.quality.toLowerCase()}
        </p>
        <div className="button">
          <div className="stat-items">
            <UserRound className="state-icon" />
            <span>{props.client}</span>
          </div>
          <div className="stat-items">
            <Copy className="state-icon" />
            <span>{props.project}</span>
          </div>
          <button className="follow-btn">
            Follow <Plus className="state-icon" />
          </button>
        </div>
      </div>
    </div>
  );
};
