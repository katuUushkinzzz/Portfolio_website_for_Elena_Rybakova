function setupGallery(gallery) {
  const track = gallery.querySelector('.gallery-track');
  const controls = gallery.querySelector('.gallery-dots');
  const slideCount = track.children.length;
  const dotCount = Math.min(5, slideCount);

  function getCurrentSlide() {
    const slide = Math.round(track.scrollLeft / track.clientWidth);
    return Math.max(0, Math.min(slide, slideCount - 1));
  }

  function getFirstDotSlide(currentSlide) {
    const centeredStart = currentSlide - Math.floor(dotCount / 2);
    return Math.max(0, Math.min(centeredStart, slideCount - dotCount));
  }

  function updateDots() {
    const currentSlide = getCurrentSlide();
    const firstSlide = getFirstDotSlide(currentSlide);

    dots.forEach((dot, index) => {
      const slide = firstSlide + index;
      dot.setAttribute('aria-label', `Кадр ${slide + 1} из ${slideCount}`);
      dot.setAttribute('aria-current', String(slide === currentSlide));
    });
  }

  function goToSlide(index) {
    const slide = Math.max(0, Math.min(index, slideCount - 1));
    track.scrollTo({ left: slide * track.clientWidth, behavior: 'instant' });
    updateDots();
  }

  const dots = Array.from({ length: dotCount }, (_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'gallery-dot';
    dot.addEventListener('click', () => {
      const firstSlide = getFirstDotSlide(getCurrentSlide());
      goToSlide(firstSlide + index);
    });
    controls.append(dot);
    return dot;
  });

  // При свайпе браузер прокручивает фотографии сам. Обновляем активную точку.
  track.addEventListener('scroll', updateDots, { passive: true });

  track.addEventListener('click', (event) => {
    if (event.button !== 0 || !event.target.matches('.project-image')) return;

    const nextSlide = (getCurrentSlide() + 1) % slideCount;
    goToSlide(nextSlide);
  });

  track.addEventListener('keydown', (event) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction) return;

    event.preventDefault();
    goToSlide(getCurrentSlide() + direction);
  });

  updateDots();
}

document.querySelectorAll('.project-gallery').forEach(setupGallery);

const mobilePortfolio = window.matchMedia('(max-width: 680px)');
const projectDescriptions = document.querySelectorAll('.project > details');

function setProjectDescriptionDefaults() {
  projectDescriptions.forEach((description) => {
    description.open = !mobilePortfolio.matches;
  });
}

setProjectDescriptionDefaults();
mobilePortfolio.addEventListener('change', setProjectDescriptionDefaults);
