function setupGallery(gallery) {
  const track = gallery.querySelector('.gallery-track');
  const controls = gallery.querySelector('.gallery-dots');
  const slideCount = track.children.length;

  function getCurrentSlide() {
    const slide = Math.round(track.scrollLeft / track.clientWidth);
    return Math.max(0, Math.min(slide, slideCount - 1));
  }

  function highlightCurrentDot() {
    const currentSlide = getCurrentSlide();

    dots.forEach((dot, index) => {
      dot.setAttribute('aria-current', String(index === currentSlide));
    });
  }

  function goToSlide(index) {
    const slide = Math.max(0, Math.min(index, slideCount - 1));
    track.scrollTo({ left: slide * track.clientWidth, behavior: 'instant' });
    highlightCurrentDot();
  }

  const dots = Array.from({ length: slideCount }, (_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'gallery-dot';
    dot.setAttribute('aria-label', `Кадр ${index + 1} из ${slideCount}`);
    dot.addEventListener('click', () => goToSlide(index));
    controls.append(dot);
    return dot;
  });

  // При свайпе браузер прокручивает фотографии сам. Обновляем активную точку.
  track.addEventListener('scroll', highlightCurrentDot, { passive: true });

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

  highlightCurrentDot();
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
