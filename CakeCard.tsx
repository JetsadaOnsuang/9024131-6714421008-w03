import React from "react";

export interface Cake {
  id: number;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  ingredients: string[];
  components: string[];
}

type CakeCardProps = {
  cake: Cake;
};

const CakeCard: React.FC<CakeCardProps> = ({ cake }) => {
  return (
    <article
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "16px",
        display: "flex",
        gap: "16px",
      }}
    >
      <img
        src={cake.imageUrl}
        alt={cake.name}
        style={{
          width: "220px",
          height: "160px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />

      <div>
        <b><span style={{ color: "#b45309" }}>{cake.category}</span></b>
        <b><h2 style={{ margin: "4px 0 8px" }}>{cake.name}</h2></b>
        <p>{cake.description}</p>

        <h3><b>ส่วนประกอบ</b></h3>
        <ul>
          {cake.components.map((component) => (
            <li key={component}>- {component}</li>
          ))}
        </ul>

        <h3><b>วัตถุดิบ</b></h3>
        <p>{cake.ingredients.join(", ")}</p>
      </div>
    </article>
  );
};

export default CakeCard;
