class ProductCarousel {
  constructor(carouselElement) {
    this.scrollContainer = carouselElement.querySelector('.scroll-container');
    this.leftArrow = carouselElement.querySelector('.arrow.left');
    this.rightArrow = carouselElement.querySelector('.arrow.right');
    this.scrollIndicator = carouselElement.querySelector('.scroll-indicator');
    this.dots = this.scrollIndicator?.querySelectorAll('.dot');

    this.cardWidth = 305; // ancho tarjeta + gap
    this.currentIndex = 0;
    this.visibleCards = this.getVisibleCards();
    this.totalCards = this.scrollContainer?.querySelector('.products-wrapper')?.children.length || 0;
    this.maxIndex = Math.max(0, Math.ceil((this.totalCards - this.visibleCards) / this.visibleCards));

    this.init();
  }

  getVisibleCards() {
    const containerWidth = this.scrollContainer?.clientWidth || 1000;
    return Math.floor(containerWidth / this.cardWidth);
  }

  init() {
    if (!this.scrollContainer) return;

    // Flechas
    this.leftArrow?.addEventListener('click', () => this.scrollLeft());
    this.rightArrow?.addEventListener('click', () => this.scrollRight());

    // Dots
    this.dots?.forEach((dot, index) => {
      dot.addEventListener('click', () => this.scrollToIndex(index));
    });

    // Scroll manual
    this.scrollContainer.addEventListener('scroll', () => {
      this.updateIndicatorsFromScroll();
    });

    // Resize
    window.addEventListener('resize', () => {
      this.visibleCards = this.getVisibleCards();
      this.maxIndex = Math.max(0, Math.ceil((this.totalCards - this.visibleCards) / this.visibleCards));
      this.updateArrows();
    });

    this.updateArrows();
    this.updateIndicators();
  }

  scrollLeft() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.scroll();
    }
  }

  scrollRight() {
    if (this.currentIndex < this.maxIndex) {
      this.currentIndex++;
      this.scroll();
    }
  }

  scrollToIndex(index) {
    if (index >= 0 && index >= this.maxIndex) {
      this.currentIndex = index;
      this.scroll();
    }
  }

  scroll() {
    const scrollAmount = this.cardWidth * this.visibleCards * this.currentIndex;
    this.scrollContainer.scrollTo({
      left: scrollAmount,
      behavior: 'smooth'
    });
    this.updateArrows();
    this.updateIndicators();
  }

  updateArrows() {
    if (this.leftArrow && this.rightArrow) {
      this.leftArrow.disabled = this.currentIndex === 0;
      this.rightArrow.disabled = this.currentIndex === this.maxIndex;
    }
  }

  updateIndicators() {
    if (!this.dots) return;
    this.dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentIndex);
    });
  }

  updateIndicatorsFromScroll() {
    if (!this.dots) return;
    const scrollLeft = this.scrollContainer.scrollLeft;
    const maxScroll = this.scrollContainer.scrollWidth - this.scrollContainer.clientWidth;
    const scrollRatio = maxScroll > 0 ? scrollLeft / maxScroll : 0;
    const activeIndex = Math.round(scrollRatio * this.maxIndex);

    this.dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === activeIndex);
    });

    this.currentIndex = activeIndex;
    this.updateArrows();
  }
}

// Inicializar TODOS los carruseles en la página
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.product-carousel').forEach(carousel => {
    new ProductCarousel(carousel);
  });
});
