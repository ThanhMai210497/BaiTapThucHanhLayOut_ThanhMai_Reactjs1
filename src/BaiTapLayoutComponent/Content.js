import React from "react";

const cards = [
  {
    
    title: "Card 1",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia saepe enim fuga! Repellat.",
    img: "https://picsum.photos/500/325?random=1",
  },
  {
    title: "Card 2",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia saepe enim fuga! Repellat.",
    img: "https://picsum.photos/500/325?random=2",
  },
  {
    title: "Card 3",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia saepe enim fuga! Repellat.",
    img: "https://picsum.photos/500/325?random=3",
  },
  {
    title: "Card 4",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia saepe enim fuga! Repellat.",
    img: "https://picsum.photos/500/325?random=4",
  },
];

export default function Content() {
  return (
    <div className="container my-5">
      <div className="row text-center">
        {cards.map((card, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card h-100">
              <img src={card.img} className="card-img-top" alt={card.title} />
              <div className="card-body">
                <h5 className="card-title">{card.title}</h5>
                <p className="card-text">{card.text}</p>
              </div>
              <div className="card-footer">
                <a href="#" className="btn btn-primary">
                  Find Out More!
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
