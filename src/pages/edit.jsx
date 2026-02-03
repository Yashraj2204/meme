import React, { useState } from "react";
import Text from "../components/text";
import { Button } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";

const EditPage = () => {
  const [params] = useSearchParams();
  const [count, setCount] = useState(0);

  const addText = () => {
    setCount(prevCount => prevCount + 1);
  };

  return (
    <div>
      <div>
        <img
          src={params.get("url")}
          width="250"
          alt="Preview"
        />

        {Array.from({ length: count }).map((_, index) => (
          <Text key={index} />
        ))}
      </div>

      <Button onClick={addText}>Add Text</Button>
    </div>
  );
};

export default EditPage;

