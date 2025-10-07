import React from 'react';

const Card = ({ data }) => {
  console.log(data);

  const readMore = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div className="cardContainer">
      {data.map((curItem, index) => (
        curItem.urlToImage ? (   // ✅ ternary instead of if-else
          <div key={index} className="card">
            <img src={curItem.urlToImage} alt={curItem.title} />
            <div className="content">
              <a
                className="title"
                onClick={() => readMore(curItem.url)}
                style={{ cursor: "pointer", color: "blue" }}
              >
                {curItem.title}
              </a>
              <p>{curItem.description}</p>
              <button onClick={() => window.open(curItem.url, "_blank")}>
                Read More
              </button>
            </div>
          </div>
        ) : null
      ))}
    </div>
  );
};

export default Card;

