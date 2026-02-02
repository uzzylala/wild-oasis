import { useEffect, useRef } from "react";

export function useOutsideClick(close) {
  const ref = useRef();

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) close();
    }

    //true: represents the capturing and bubbling phase

    document.addEventListener("click", handleClick, true);

    () => removeEventListener("click", handleClick, true);
  }, [close]);

  return { ref };
}
