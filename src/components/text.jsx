import React, { useState } from "react";
import { Rnd } from "react-rnd";


const Text = () => {
  const [editMode, setEditMode] = useState(false);
  const [val, setValue] = useState("Double Click to Edit");

  return (
    <Rnd default={{ x: 0, y: 0, width: 320, height: 200 }}>
      <div className="draggable-text">
        {editMode ? (
          <input
            type="Text"
            value={val}
            onChange={(e) => setValue(e.target.value)}
            onDoubleClick={() => setEditMode(false)}
            autoFocus
          />
        ) : (
          <h1 onDoubleClick={() => setEditMode(true)}>
            {val}
          </h1>
        )}
      </div>
    </Rnd>
  );
};

export default Text;

