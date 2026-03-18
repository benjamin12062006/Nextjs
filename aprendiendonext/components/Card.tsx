import { ReactNode } from "react";

function Card({children}: {children:ReactNode}) {
    return (
    <div className="bg-dark shadow-md border-1 rounded-lg p-6 bg-center">
      {children}
    </div>
  );
}

export default Card;
