import { Button } from "@mui/material";
import { useEffect, useState } from "react";

const Name = () => {
  const [a, seta] = useState("");
  useEffect(()=>{seta("Java")},[])

  return (
    <div>
      <h1>WELCOME {a}</h1>

      <Button variant="contained" onClick={() => seta("Java")}>
        Java
      </Button>&nbsp;&nbsp;

      <Button variant="contained" onClick={() => seta("Python")}>
        Python
      </Button>&nbsp;&nbsp;

      <Button variant="contained" onClick={() => seta("React")}>
        React
      </Button>
    </div>
  );
};

export default Name      