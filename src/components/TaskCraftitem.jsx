import React, { useState } from "react";

const TaskCraftItem = ({ id, txt, completed, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 20px",
      width: "100%",
      position: "relative"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <input type="checkbox" defaultChecked={completed} style={{ cursor: "pointer" }} />
        <span style={{ fontSize: "16px" }}>{txt}</span>
      </div>
      
      <div style={{ position: "relative" }}>
        <div 
          onClick={() => setShowMenu(!showMenu)} 
          style={{ cursor: "pointer", fontWeight: "bold", fontSize: "18px", padding: "0 10px" }}
        >
          ...
        </div>

        {showMenu && (
          <div style={{
            position: "absolute",
            right: "0",
            top: "25px",
            background: "#ffffff",
            border: "1px solid #ccc",
            borderRadius: "4px",
            boxShadow: "0px 2px 5px rgba(0,0,0,0.2)",
            zIndex: "10"
          }}>
            <button 
              onClick={() => {
                onDelete(id);
                setShowMenu(false);
              }}
              style={{
                background: "none",
                border: "none",
                color: "red",
                padding: "8px 15px",
                cursor: "pointer",
                fontSize: "14px",
                whiteSpace: "nowrap",
                fontWeight: "500"
              }}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCraftItem;