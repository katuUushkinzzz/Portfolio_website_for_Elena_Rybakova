function setupGallery(gallery) {
  const track = gallery.querySelector('.gallery-track');
  const slideCount = track.children.length;

  function moveBy(direction) {
    const currentSlide = Math.round(track.scrollLeft / track.clientWidth);
    const nextSlide = (currentSlide + direction + slideCount) % slideCount;
    track.scrollTo({ left: nextSlide * track.clientWidth, behavior: 'instant' });
  }

  gallery.querySelector('.previous').addEventListener('click', () => moveBy(-1));
  gallery.querySelector('.next').addEventListener('click', () => moveBy(1));

  track.addEventListener('click', (event) => {
    if (event.target.matches('.project-image')) moveBy(1);
  });

  track.addEventListener('keydown', (event) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction) return;

    event.preventDefault();
    moveBy(direction);
  });
}

document.querySelectorAll('.project-gallery').forEach(setupGallery);
