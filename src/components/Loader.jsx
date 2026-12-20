import { useEffect, useState } from "react";

// Shows the logo + progress bar, then fades out after the animation has played.
export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="loader" className={hidden ? "hidden" : ""}>
      <img src="/media/gothic-logo.png" alt="Logo" className="loader-logo" />
      <div className="loader-bar">
        <div className="loader-bar-fill"></div>
      </div>
    </div>
  );
}
