import { useState, useEffect } from 'react';

// scroll to top button component
const ScrollToTopButton = () => {
  // state to check if button should be visible
  const [isVisible, setIsVisible] = useState(false);

  // handle scroll event
  useEffect(() => {
    const toggleVisibility = () => {
      // show button if scroll passed 300px
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // listen to scroll event
    window.addEventListener('scroll', toggleVisibility);

    // cleanup event listener
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // function to scroll back to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // button UI
  return (
    <button
      className={`btn btn-primary rounded-circle shadow-lg position-fixed ${isVisible ? 'd-block' : 'd-none'}`}
      onClick={scrollToTop}
      style={{
        bottom: '30px', // position bottom
        right: '30px', // position right
        width: '50px', // button width
        height: '50px', // button height
        zIndex: 1000, // keep above other elements
        border: 'none',
        transition: 'all 0.3s ease' // smooth fade
      }}
      title="Scroll to top"
    >
      ↑
    </button>
  );
};

export default ScrollToTopButton;
