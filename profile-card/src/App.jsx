// import React from 'react';
import { Cards } from './components/cards';

export const App = () => {
  const designerData =[
    {
      id: 1,
      ImgUrl: "/faith.png",
      Name: "Sophia Bennett",
      specialty: "Product Designer",
      quality: "Similicity & Usability",
      client: "312",
      project: "48",
    },
    {
      id: 2,
      ImgUrl: "/hassan.png",
      Name: "Liam Vancce",
      specialty: "UI/UX Architect",
      quality: "Attention to Detail & precision",
      client: "316",
      project: "38",
    },
    {
      id: 3,
      ImgUrl: "/shams.png",
      Name: "Elena Rostove",
      specialty: "Interaction Designer",
      quality: "Micro-Animation Mastery",
      client: "212",
      project: "23",
      
    },
  ];

  return(
    <div className="parent">
      {designerData.map((elem)=>(
        <Cards
        key={elem.id}
        ImgUrl={elem.ImgUrl}
        Name={elem.Name}
        specialty={elem.specialty}
        quality={elem.quality}
        client={elem.client}
        project={elem.project}
        />
      ))}
    </div>
  )
};