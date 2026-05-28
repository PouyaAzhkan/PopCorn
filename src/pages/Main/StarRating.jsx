import React, { useState } from "react";
import Star from "./Star";

const StarRating = ({ maxRating, size, StarColor, userRating, setUserRating }) => {
  const [tempRating, setTempRating] = useState(0)
  
  const handleRating = (userRating) => {
     setUserRating(userRating)
  }
  
  return (
    <div>
        {Array.from({length: maxRating}, (_, i) => (
           <Star 
              key={i} 
              size={size}
              StarColor={StarColor}
              onRate={() => handleRating(i + 1)}
              full={tempRating ? tempRating >= i + 1 : userRating >= i + 1}
              onHoverIn={() => setTempRating(i + 1)}
              onHoverOut={() => setTempRating(0)}
          /> 
        ))}
        <span className="Count">{tempRating || userRating || 0}</span>
    </div>
  );
};

export { StarRating };
