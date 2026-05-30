import { useEffect } from "react";

function useAnimation() {

  useEffect(() => {

    const observer =
      new IntersectionObserver(
        (entries) => {

          entries.forEach(
            (entry) => {

              if (
                entry.isIntersecting
              ) {
                entry.target.classList.add(
                  "show"
                );
              }

            }
          );
        },
        {
          threshold: 0.2,
        }
      );

    const hidden =
      document.querySelectorAll(
        ".hidden-section"
      );

    hidden.forEach((el) =>
      observer.observe(el)
    );

    return () =>
      observer.disconnect();

  }, []);
}

export default useAnimation;