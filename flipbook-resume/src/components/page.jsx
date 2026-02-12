import React from "react";

const Page = React.forwardRef((props, ref) => {
  return (
    <div
      ref={ref}
      className="page"
      style={{
        width: "100%",
        height: "100%",
        padding: "40px",
        boxSizing: "border-box",
        backgroundColor: "#ff9500",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        boxShadow: "0 0 20px rgba(0,0,0,0.2)"
      }}
    >
      {props.children}
    </div>
  );
});

Page.displayName = "Page";

export default Page;