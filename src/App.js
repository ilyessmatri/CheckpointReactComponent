import React from "react";
import { Card } from "react-bootstrap";
import Image from "./image";
import Name from "./name";
import Price from "./price";
import Description from "./description";

const App = () => {
  const firstName = "Ilyess";
  return (
    <div className="d-flex flex-column align-items-center mt-5">
      <Card
        style={{
          width: "18rem",
          textAlign: "center",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        <Card.Body>
          <Image />
          <Card.Title>
            <Name />
          </Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            <Price />
          </Card.Subtitle>
          <Card.Text>
            <Description />
          </Card.Text>
        </Card.Body>
      </Card>

      <div className="mt-4">
        {firstName ? (
          <>
            <h3>Hello,comecode</h3>
            <img
              src="/labtop.jpg"
              alt="Hello"
              style={{ width: "100px", marginTop: "10px" }}
            />
          </>
        ) : (
          <h3>Hello, there!</h3>
        )}
      </div>
    </div>
  );
};

export default App;
