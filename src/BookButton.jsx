import React from "react";

function BookButton({ onBook }) {
  console.log("Child Rendered!");

  return (
    <button
      onClick={onBook}
      style={{
        padding: "10px",
        fontSize: "16px",
        backgroundColor: "lightblue",
        width: "100%",
      }}
    >
      Book Event
    </button>
  );
}

export default React.memo(BookButton);
