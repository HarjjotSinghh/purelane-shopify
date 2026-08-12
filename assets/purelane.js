(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!customElements.get('purelane-reveal')) {
    customElements.define(
      'purelane-reveal',
      class PurelaneReveal extends HTMLElement {
        connectedCallback() {
          const items = this.querySelectorAll('.pl-rv');
          if (!items.length) return;
          if (reduce || !('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('is-in'));
            return;
          }
          this.observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-in');
                  this.observer.unobserve(entry.target);
                }
              });
            },
            { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
          );
          items.forEach((el) => this.observer.observe(el));
        }

        disconnectedCallback() {
          if (this.observer) this.observer.disconnect();
        }
      }
    );
  }

  if (!customElements.get('purelane-hero-stage')) {
    customElements.define(
      'purelane-hero-stage',
      class PurelaneHeroStage extends HTMLElement {
        connectedCallback() {
          this.slides = [...this.querySelectorAll('[data-slide]')];
          this.dots = [...this.querySelectorAll('[data-dot]')];
          this.index = 0;
          this.timer = null;
          this.interval = Number(this.dataset.interval) || 3800;

          this.dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
              this.stop();
              this.go(i);
              this.play();
            });
          });

          this.addEventListener('mouseenter', () => this.stop());
          this.addEventListener('mouseleave', () => this.play());
          this.addEventListener('focusin', () => this.stop());
          this.addEventListener('focusout', () => this.play());

          if ('IntersectionObserver' in window) {
            this.viewObserver = new IntersectionObserver(
              (entries) => {
                entries.forEach((entry) => {
                  entry.isIntersecting ? this.play() : this.stop();
                });
              },
              { threshold: 0.2 }
            );
            this.viewObserver.observe(this);
          } else {
            this.play();
          }
        }

        go(n) {
          if (!this.slides.length) return;
          this.index = (n + this.slides.length) % this.slides.length;
          this.slides.forEach((slide, i) => slide.classList.toggle('is-on', i === this.index));
          this.dots.forEach((dot, i) => {
            const on = i === this.index;
            dot.classList.toggle('is-on', on);
            dot.setAttribute('aria-selected', on ? 'true' : 'false');
          });
        }

        play() {
          if (this.timer || reduce || this.slides.length < 2) return;
          this.timer = setInterval(() => this.go(this.index + 1), this.interval);
        }

        stop() {
          if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
          }
        }

        disconnectedCallback() {
          this.stop();
          if (this.viewObserver) this.viewObserver.disconnect();
        }
      }
    );
  }

  if (!customElements.get('purelane-marquee')) {
    customElements.define(
      'purelane-marquee',
      class PurelaneMarquee extends HTMLElement {
        connectedCallback() {
          const track = this.querySelector('[data-track]');
          if (!track || reduce) return;
          this.addEventListener('mouseenter', () => {
            track.style.animationPlayState = 'paused';
          });
          this.addEventListener('mouseleave', () => {
            track.style.animationPlayState = 'running';
          });
        }
      }
    );
  }

  if (!customElements.get('purelane-scenes')) {
    customElements.define(
      'purelane-scenes',
      class PurelaneScenes extends HTMLElement {
        connectedCallback() {
          this.scenes = [...this.querySelectorAll('[data-scene-layer]')];
          this.zones = [...document.querySelectorAll('[data-pl-scene]')];
          this.current = 0;
          this.onScroll = () => {
            if (this.raf) return;
            this.raf = requestAnimationFrame(() => {
              this.raf = null;
              this.pick();
            });
          };
          window.addEventListener('scroll', this.onScroll, { passive: true });
          window.addEventListener('resize', this.onScroll);
          this.pick();
        }

        pick() {
          const focus = window.scrollY + window.innerHeight * 0.5;
          let n = 1;
          this.zones.forEach((zone) => {
            const top = zone.getBoundingClientRect().top + window.scrollY;
            if (top <= focus) n = parseInt(zone.getAttribute('data-pl-scene'), 10) || n;
          });
          if (n === this.current) return;
          this.current = n;
          this.scenes.forEach((scene, i) => scene.classList.toggle('is-on', i + 1 === n));
          this.setAttribute('data-d', String(n));
        }

        disconnectedCallback() {
          window.removeEventListener('scroll', this.onScroll);
          window.removeEventListener('resize', this.onScroll);
        }
      }
    );
  }
})();
