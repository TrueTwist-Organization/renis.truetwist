import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CardStack } from './ui/CardStack';
import { AnimatedHeading } from './ui/AnimatedHeading';

/** One full-height panel per home section — scrolled inside the TV viewport. */
export function HomeTvScreenSlides({
  serviceCardItems,
  insightItems,
  teamImage,
  roboticHand,
  testimonials = [],
  navigate,
}) {
  const topInsight = insightItems[0];
  const featuredReview = testimonials[0];

  return (
    <div className="home-tv-slides">
      <article className="home-tv-slide home-tv-slide--services" data-tv-slide="services">
        <p className="home-tv-slide__eyebrow">01 — Services</p>
        <AnimatedHeading
          text="Our Specialized Services"
          highlightText="Services"
          className="home-tv-slide__title text-white"
        />
        <p className="home-tv-slide__text">
          End-to-end digital solutions tailored to your business needs.
        </p>
        <div className="home-tv-slide__cardstack">
          <CardStack
            items={serviceCardItems}
            loop
            autoAdvance
            intervalMs={2200}
            showDots
            cardWidth={280}
            cardHeight={180}
            onActiveCardActivate={(item) => {
              if (item.href) navigate(item.href);
            }}
          />
        </div>
        <Link to="/services" className="home-tv-slide__link">
          All services <ArrowRight size={14} />
        </Link>
      </article>

      <article className="home-tv-slide home-tv-slide--team" data-tv-slide="team">
        <p className="home-tv-slide__eyebrow">02 — Team</p>
        <AnimatedHeading
          text="Meet the Innovators"
          highlightText="Innovators"
          className="home-tv-slide__title text-white"
        />
        <p className="home-tv-slide__text">
          Engineers, designers, and strategists — one crew shipping with clarity and momentum.
        </p>
        <img src={teamImage} alt="" className="home-tv-slide__team-img" />
        <Link to="/team" className="home-tv-slide__link">
          Meet the team <ArrowRight size={14} />
        </Link>
      </article>

      <article className="home-tv-slide home-tv-slide--reviews" data-tv-slide="testimonials" style={{ position: 'relative' }}>

        <p className="home-tv-slide__eyebrow">03 — Testimonials</p>
        <AnimatedHeading
          text="Our Strategic Solutions"
          highlightText="Solutions"
          className="home-tv-slide__title text-white"
        />
        {featuredReview ? (
          <>
            <div className="home-tv-slide__review-card">
              {featuredReview.poster && (
                <img src={featuredReview.poster} alt="" className="home-tv-slide__review-avatar" />
              )}
              <div>
                <p className="home-tv-slide__quote">&ldquo;{featuredReview.text}&rdquo;</p>
                <p className="home-tv-slide__quote-author">
                  — {featuredReview.name}
                  {featuredReview.company ? `, ${featuredReview.company}` : ''}
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            <blockquote className="home-tv-slide__quote">
              &ldquo;TrueTwist delivered beyond expectations — fast, polished, and reliable.&rdquo;
            </blockquote>
            <p className="home-tv-slide__quote-author">— Strategic Partner</p>
          </>
        )}
      </article>

      <article className="home-tv-slide home-tv-slide--insights" data-tv-slide="insights">
        <p className="home-tv-slide__eyebrow">04 — Feedback</p>
        <AnimatedHeading
          text="What Users Say"
          highlightText="Say"
          className="home-tv-slide__title text-white"
        />
        <p className="home-tv-slide__text">
          Discover how thousands of teams streamline their operations with our platform.
        </p>
        <Link to="/contact" className="home-tv-slide__link">
          Read reviews <ArrowRight size={14} />
        </Link>
      </article>

      <article className="home-tv-slide home-tv-slide--cta" data-tv-slide="cta" style={{ position: 'relative' }}>
        <p className="home-tv-slide__eyebrow">05 — Start</p>
        <h2 className="home-tv-slide__title text-white">Ready to build the future?</h2>
        <p className="home-tv-slide__text">
          AI, cloud, and next-gen products — let&apos;s ship something remarkable together.
        </p>
        {roboticHand && (
          <div
            className="home-tv-slide__cta-visual"
            style={{ backgroundImage: `url(${roboticHand})` }}
            aria-hidden
          />
        )}

        <Link to="/contact" className="btn-primary home-tv-slide__cta">
          Start Your Project <ArrowRight size={16} />
        </Link>
      </article>
    </div>
  );
}
