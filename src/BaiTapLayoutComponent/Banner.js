import React from "react";

export default function Banner() {
  return (
    <header className="bg-light py-5">
      <div className="container text-center">
        <h1 className="fw-bold">A Warm Welcome!</h1>
        <p className="lead text-muted mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint enim quod eius. Quasi debitis modi eligendi quibusdam vitae eos maiores?
        </p>
        <a href="#" className="btn btn-primary btn-lg">Call to action!</a>
      </div>
    </header>
  );
}
