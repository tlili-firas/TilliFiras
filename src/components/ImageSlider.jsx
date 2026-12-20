import { useEffect, useState } from "react";

export default function ImageSlider({ images, alt }) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  // Left / right arrow keys while the slider is on screen.
  useEffect(() => {
    if (count < 2) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [count]);

  return (
    <div className="slider">
      <div className="slider__track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map((src, i) => (
          <img
            key={src}
            className="slider__img"
            src={src}
            alt={`${alt} screenshot ${i + 1} of ${count}`}
          />
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            className="slider__btn slider__btn--prev"
            aria-label="Previous image"
            onClick={() => setIndex((i) => (i - 1 + count) % count)}
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button
            type="button"
            className="slider__btn slider__btn--next"
            aria-label="Next image"
            onClick={() => setIndex((i) => (i + 1) % count)}
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
          <div className="slider__dots">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                className={`slider__dot ${i === index ? "slider__dot--active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
