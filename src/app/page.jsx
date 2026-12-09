'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const images = {
  hero: 'https://image.tmdb.org/t/p/w1280/Ab0xvjvnZIbqKUItfX08jf1qH17.jpg',
  trending1: 'https://image.tmdb.org/t/p/w1280/rObL4of4eFA8yWaN9pRFo9aOVNi.jpg',
  trending2: 'https://image.tmdb.org/t/p/w1280/v8xVDqt8uCul3c3mgx4VpGCwxJC.jpg',
  cinema1: 'https://image.tmdb.org/t/p/w500/jzPwsojjFStf5lR5Nm07w2hH56G.jpg',
  cinema2: 'https://image.tmdb.org/t/p/w500/5ffVOGY3x3Sn3jovzvycJeizpks.jpg',
  cinema3: 'https://image.tmdb.org/t/p/w500/9l1NuFjel2j89hiuiJbsxfblqjy.jpg',
  coming1: 'https://image.tmdb.org/t/p/w500/jzPwsojjFStf5lR5Nm07w2hH56G.jpg',
  coming2: 'https://image.tmdb.org/t/p/w500/5ffVOGY3x3Sn3jovzvycJeizpks.jpg',
  coming3: 'https://image.tmdb.org/t/p/w500/9l1NuFjel2j89hiuiJbsxfblqjy.jpg',
  tv1: 'https://image.tmdb.org/t/p/w500/jzPwsojjFStf5lR5Nm07w2hH56G.jpg',
  tv2: 'https://image.tmdb.org/t/p/w500/5ffVOGY3x3Sn3jovzvycJeizpks.jpg',
  tv3: 'https://image.tmdb.org/t/p/w500/9l1NuFjel2j89hiuiJbsxfblqjy.jpg',
  india1: 'https://image.tmdb.org/t/p/w500/jzPwsojjFStf5lR5Nm07w2hH56G.jpg',
  india2: 'https://image.tmdb.org/t/p/w500/5ffVOGY3x3Sn3jovzvycJeizpks.jpg',
  india3: 'https://image.tmdb.org/t/p/w500/9l1NuFjel2j89hiuiJbsxfblqjy.jpg',
  absolute1: 'https://image.tmdb.org/t/p/w500/jzPwsojjFStf5lR5Nm07w2hH56G.jpg',
  absolute2: 'https://image.tmdb.org/t/p/w500/5ffVOGY3x3Sn3jovzvycJeizpks.jpg',
  footer: 'https://image.tmdb.org/t/p/w1280/Ab0xvjvnZIbqKUItfX08jf1qH17.jpg',
};

const moodCategories = [
  { title: 'Mind-bending', desc: 'Films that warp reality and leave you thinking for days', icon: '🧠' },
  { title: 'Edge of your seat', desc: 'Tension that builds until the final frame', icon: '😰' },
  { title: 'Epic', desc: 'Grand stories, sweeping scope, unforgettable spectacle', icon: '🏛️' },
  { title: 'Feel-good', desc: 'Warm, uplifting stories that restore your faith in humanity', icon: '☀️' },
  { title: 'Dark & gritty', desc: 'Bleak worlds, moral ambiguity, no easy answers', icon: '🌑' },
  { title: 'Laugh out loud', desc: 'Comedy that lands every beat', icon: '😂' },
];

const faqs = [
  { q: 'How does Reelipse know what\'s trending?', a: 'We aggregate real-time data from multiple streaming platforms, box office reports, and social signals, updated every 30 minutes.' },
  { q: 'Can I filter by streaming service?', a: 'Yes. Every title shows exactly where to watch it — Netflix, Prime Video, Disney+, JioCinema, and 50+ more services across regions.' },
  { q: 'What is a "Verdict"?', a: 'Our verdict distills critic and audience consensus into a clear, spoiler-free recommendation: Watch, Skip, or Stream.' },
  { q: 'Do you cover Indian cinema?', a: 'Absolutely. Bollywood, Tollywood, Kollywood, Mollywood, and regional industries — with dedicated "Trending in India" and "In Cinemas Now (India)" sections.' },
  { q: 'How are "Movies Like" recommendations generated?', a: 'We analyze plot, tone, themes, directors, cast, and viewer overlap to surface titles that genuinely feel similar — not just same genre.' },
];

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-reelipse-surface-1/90 backdrop-blur-md border-b border-reelipse-border">
      <div className="section-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-4 lg:gap-8">
            <Link href="/" className="font-geist text-xl font-medium text-reelipse-foreground transition-opacity hover:opacity-70">
              Reelipse
            </Link>
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="#discover" className="text-reelipse-muted-1 text-sm font-medium transition-colors hover:text-reelipse-foreground">
                Discover
              </Link>
              <Link href="#tv-shows" className="text-reelipse-muted-1 text-sm font-medium transition-colors hover:text-reelipse-foreground">
                TV Shows
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button className="button-tertiary text-sm">
              Language
            </button>
            <button className="button-primary text-sm">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-32 px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={images.hero}
          alt=""
          className="w-full h-full object-cover opacity-15"
          style={{
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`,
            transition: 'transform 0.1s linear',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-reelipse-background via-reelipse-background/90 to-reelipse-background" />
      </div>

      <div className="relative z-10 section-container max-w-content-lg text-center">
        <h1 className="text-h1 font-instrument-serif text-reelipse-foreground mb-8 animate-pr-rise" style={{ letterSpacing: '-0.02em' }}>
          Every movie. Every show. Every answer.
        </h1>
        <p className="text-lg text-reelipse-muted-1 mb-12 max-w-2xl mx-auto animate-pr-rise" style={{ animationDelay: '100ms' }}>
          What's trending, what's in cinemas, and whether it's worth your evening. Every film, TV show and anime, answered in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-pr-rise" style={{ animationDelay: '200ms' }}>
          <button className="button-primary text-lg px-8 py-4">
            Ask anything about any movie /
          </button>
          <button className="button-secondary text-lg px-6 py-3">
            Movies like How to Rob a Bank
          </button>
          <button className="button-secondary text-lg px-6 py-3">
            Something feel-good
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto animate-pr-rise" style={{ animationDelay: '300ms' }}>
          <article className="card overflow-hidden group">
            <div className="relative aspect-[2/3] overflow-hidden">
              <img
                src={images.trending1}
                alt="How to Rob a Bank"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-reelipse-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-xs font-medium text-reelipse-accent-1 uppercase tracking-wider">Trending today</span>
                <h3 className="text-lg font-instrument-serif text-reelipse-foreground mt-1">How to Rob a Bank</h3>
                <p className="text-sm text-reelipse-muted-1 mt-1">2024 · Documentary · 7.8/10</p>
              </div>
            </div>
          </article>

          <article className="card overflow-hidden group">
            <div className="relative aspect-[2/3] overflow-hidden">
              <img
                src={images.trending2}
                alt="Movie 2"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-reelipse-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-xs font-medium text-reelipse-accent-2 uppercase tracking-wider">In cinemas</span>
                <h3 className="text-lg font-instrument-serif text-reelipse-foreground mt-1">Dune: Part Two</h3>
                <p className="text-sm text-reelipse-muted-1 mt-1">2024 · Sci-Fi · 8.5/10</p>
              </div>
            </div>
          </article>

          <article className="card overflow-hidden group">
            <div className="relative aspect-[2/3] overflow-hidden">
              <img
                src={images.trending3}
                alt="Movie 3"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-reelipse-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-xs font-medium text-reelipse-accent-3 uppercase tracking-wider">Coming soon</span>
                <h3 className="text-lg font-instrument-serif text-reelipse-foreground mt-1">Avengers: Doomsday</h3>
                <p className="text-sm text-reelipse-muted-1 mt-1">2026 · Action · TBA</p>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-reelipse-muted-1/50">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="section-container mb-8 lg:mb-12">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-h2 font-instrument-serif text-reelipse-foreground" style={{ letterSpacing: '-0.01em' }}>
            {title}
          </h2>
          {subtitle && (
            <p className="text-base text-reelipse-muted-1 mt-2 max-w-content-md">
              {subtitle}
            </p>
          )}
        </div>
        {action && (
          <div className="flex-shrink-0 mt-4 sm:mt-0">
            {action}
          </div>
        )}
      </div>
    </div>
  );
}

function MovieCard({ image, title, year, genre, rating, badge, badgeColor, onClick }) {
  return (
    <article className="card overflow-hidden group cursor-pointer" onClick={onClick}>
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-reelipse-background/90 via-reelipse-background/30 to-transparent" />
        {badge && (
          <div className="absolute top-3 left-3">
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${badgeColor}`}>
              {badge}
            </span>
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4 text-left">
          <h3 className="text-lg font-instrument-serif text-reelipse-foreground line-clamp-1 group-hover:text-reelipse-accent-1 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-reelipse-muted-1 mt-1">
            {year} · {genre} · {rating}/10
          </p>
        </div>
      </div>
    </article>
  );
}

function TrendingSection() {
  const movies = [
    { image: images.trending1, title: 'How to Rob a Bank', year: '2024', genre: 'Documentary', rating: '7.8', badge: 'Trending', badgeColor: 'bg-reelipse-accent-1 text-reelipse-background' },
    { image: images.trending2, title: 'Dune: Part Two', year: '2024', genre: 'Sci-Fi', rating: '8.5', badge: 'Trending', badgeColor: 'bg-reelipse-accent-1 text-reelipse-background' },
    { image: images.trending3, title: 'The Bear', year: '2023', genre: 'Drama', rating: '8.6', badge: 'Trending', badgeColor: 'bg-reelipse-accent-1 text-reelipse-background' },
    { image: images.trending1, title: 'Shōgun', year: '2024', genre: 'Historical', rating: '8.7', badge: 'Trending', badgeColor: 'bg-reelipse-accent-1 text-reelipse-background' },
    { image: images.trending2, title: 'Fallout', year: '2024', genre: 'Action', rating: '8.4', badge: 'Trending', badgeColor: 'bg-reelipse-accent-1 text-reelipse-background' },
    { image: images.trending3, title: 'Ripley', year: '2024', genre: 'Thriller', rating: '8.1', badge: 'Trending', badgeColor: 'bg-reelipse-accent-1 text-reelipse-background' },
  ];

  return (
    <section id="discover" className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader
        title="Trending this week"
        subtitle="What the world is watching right now, updated every half hour."
        action={<Link href="#" className="button-secondary">See all trending</Link>}
      />

      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {movies.map((movie, i) => (
            <MovieCard key={i} {...movie} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <button className="button-primary">See Verdict & Where to Watch</button>
          <button className="button-secondary">Movies Like This</button>
          <button className="button-primary">See Verdict & Where to Watch</button>
        </div>
      </div>
    </section>
  );
}

function CinemasSection() {
  const movies = [
    { image: images.cinema1, title: 'Scene', year: '2024', genre: 'Thriller', rating: '7.7', badge: 'New', badgeColor: 'bg-reelipse-accent-2 text-reelipse-background' },
    { image: images.cinema2, title: 'Hanuman Ansh', year: '2026', genre: 'Action', rating: '7.8', badge: 'New', badgeColor: 'bg-reelipse-accent-2 text-reelipse-background' },
    { image: images.cinema3, title: 'Gajab Raat', year: '2026', genre: 'Comedy', rating: '5.8', badge: 'New', badgeColor: 'bg-reelipse-accent-2 text-reelipse-background' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader
        title="In cinemas now"
        subtitle="Playing in India this week."
        action={<Link href="#" className="button-secondary">All Films in Cinemas</Link>}
      />

      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {movies.map((movie, i) => (
            <MovieCard key={i} {...movie} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <button className="button-secondary text-sm">Scene 6 Nov · 7.7/10 New</button>
          <button className="button-secondary">All Films in Cinemas</button>
        </div>
      </div>
    </section>
  );
}

function ComingSoonSection() {
  const movies = [
    { image: images.coming1, title: 'Avengers: Doomsday', year: '2026', genre: 'Action', rating: 'TBA', badge: 'In 15 days', badgeColor: 'bg-reelipse-accent-3 text-reelipse-background' },
    { image: images.coming2, title: 'Dada', year: '2024', genre: 'Drama', rating: 'TBA', badge: '24 Dec', badgeColor: 'bg-reelipse-accent-3 text-reelipse-background' },
    { image: images.coming3, title: 'Thagappan', year: '2024', genre: 'Action', rating: 'TBA', badge: '24 Dec', badgeColor: 'bg-reelipse-accent-3 text-reelipse-background' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader title="Coming soon" />

      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {movies.map((movie, i) => (
            <MovieCard key={i} {...movie} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <button className="button-secondary text-sm">Avengers: Doomsday</button>
          <button className="button-secondary text-sm">In 15 days 24 Dec Dada</button>
          <button className="button-secondary text-sm">In 15 days 24 Dec Thagappan</button>
        </div>
      </div>
    </section>
  );
}

function TVShowsSection() {
  const shows = [
    { image: images.tv1, title: 'The Bear', year: '2023', genre: 'Drama', rating: '8.6', badge: 'S3 Streaming', badgeColor: 'bg-reelipse-accent-2 text-reelipse-background' },
    { image: images.tv2, title: 'Shōgun', year: '2024', genre: 'Historical', rating: '8.7', badge: 'New Episode', badgeColor: 'bg-reelipse-accent-2 text-reelipse-background' },
    { image: images.tv3, title: 'Fallout', year: '2024', genre: 'Action', rating: '8.4', badge: 'Season 1', badgeColor: 'bg-reelipse-accent-2 text-reelipse-background' },
  ];

  return (
    <section id="tv-shows" className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader
        title="Trending TV shows"
        subtitle="The series everyone is watching this week, with every season and episode."
        action={<Link href="#" className="button-secondary">All TV Shows</Link>}
      />

      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shows.map((show, i) => (
            <MovieCard key={i} {...show} />
          ))}
        </div>
      </div>
    </section>
  );
}

function IndiaSection() {
  const movies = [
    { image: images.india1, title: 'Scene', year: '2026', genre: 'Thriller', rating: '7.7', badge: 'New', badgeColor: 'bg-reelipse-accent-1 text-reelipse-background' },
    { image: images.india2, title: 'Hanuman Ansh', year: '2026', genre: 'Action', rating: '7.8', badge: 'New', badgeColor: 'bg-reelipse-accent-1 text-reelipse-background' },
    { image: images.india3, title: 'Gajab Raat', year: '2026', genre: 'Comedy', rating: '5.8', badge: 'New', badgeColor: 'bg-reelipse-accent-1 text-reelipse-background' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader
        title="Trending in India"
        subtitle="The most-watched Indian films from the past year."
      />

      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {movies.map((movie, i) => (
            <MovieCard key={i} {...movie} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <button className="button-secondary text-sm">Scene 2026 · 7.7/10 New</button>
          <button className="button-secondary text-sm">Hanuman Ansh 2026 · 7.8/10 New</button>
          <button className="button-secondary text-sm">Gajab Raat 2026 · 5.8/10 New</button>
        </div>
      </div>
    </section>
  );
}

function MoodSection() {
  return (
    <section className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader title="What are you in the mood for?" />

      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {moodCategories.map((mood, i) => (
            <article
              key={i}
              className="card p-6 text-left group cursor-pointer transition-all duration-300 hover:border-reelipse-accent-1/50 border border-transparent"
            >
              <div className="text-4xl mb-4 animate-pr-sway">{mood.icon}</div>
              <h3 className="text-xl font-instrument-serif text-reelipse-foreground mb-2 group-hover:text-reelipse-accent-1 transition-colors">
                {mood.title}
              </h3>
              <p className="text-reelipse-muted-1 text-sm">{mood.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DecideSection() {
  return (
    <section className="py-16 lg:py-24 bg-reelipse-accent-1">
      <div className="section-container text-center max-w-content-md">
        <h2 className="text-h2 font-instrument-serif text-reelipse-background mb-6" style={{ letterSpacing: '-0.01em' }}>
          Can't decide? We'll decide.
        </h2>
        <p className="text-lg text-reelipse-background/80 mb-8">
          Tell us what you like (or hate), and we'll pick something you'll actually enjoy. No endless scrolling.
        </p>
        <button className="button-primary text-lg px-8 py-4 bg-reelipse-background text-reelipse-accent-1 hover:bg-reelipse-background/90">
          Pick for me
        </button>
      </div>
    </section>
  );
}

function AbsoluteCinemaSection() {
  const movies = [
    { image: images.absolute1, title: 'The Godfather', year: '1972', genre: 'Crime', rating: '8.7', rank: '2' },
    { image: images.absolute2, title: '12 Angry Men', year: '1957', genre: 'Drama', rating: '8.6', rank: '4' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader
        title="Absolute cinema"
        subtitle="The highest-rated films of all time, by thousands of viewer scores."
        action={<Link href="#" className="button-secondary">See the Full List</Link>}
      />

      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {movies.map((movie, i) => (
            <article key={i} className="card overflow-hidden group flex lg:flex-row">
              <div className="relative w-full lg:w-48 flex-shrink-0 aspect-[2/3] lg:aspect-auto overflow-hidden">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl font-geist font-medium text-reelipse-muted-1">{movie.rank}</span>
                  <h3 className="text-xl font-instrument-serif text-reelipse-foreground">{movie.title}</h3>
                </div>
                <p className="text-reelipse-muted-1 text-sm mb-4">{movie.year} · {movie.genre} · {movie.rating}/10</p>
                <button className="button-primary w-fit">See Verdict & Where to Watch</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MoviesLikeSection() {
  const searches = [
    'Movies like Avengers: Doomsday',
    'Movies like Clayface',
    'Movies like Dune: Part Three',
    'Movies like The Batman',
    'Movies like Oppenheimer',
    'Movies like Parasite',
    'Movies like Interstellar',
    'Movies like Everything Everywhere All at Once',
  ];

  return (
    <section className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader title={'Popular "movies like" searches'} />

      <div className="section-container">
        <div className="flex flex-wrap gap-3">
          {searches.map((search, i) => (
            <button key={i} className="button-secondary text-sm px-4 py-2">
              {search}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function GuideSection() {
  const guides = [
    { title: 'trending this week', href: '#discover' },
    { title: 'in cinemas now', href: '#cinemas' },
    { title: 'coming soon', href: '#coming' },
    { title: 'trending TV shows', href: '#tv-shows' },
    { title: 'trending in India', href: '#india' },
    { title: 'absolute cinema', href: '#absolute' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader title="Your guide to what to watch next" />

      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link
              key={i}
              href={guide.href}
              className="card p-6 text-left group transition-all duration-300 hover:border-reelipse-accent-1/50 border border-transparent"
            >
              <h3 className="text-lg font-instrument-serif text-reelipse-foreground group-hover:text-reelipse-accent-1 transition-colors capitalize">
                {guide.title}
              </h3>
              <p className="text-reelipse-muted-1 text-sm mt-2">Explore curated lists and personalized recommendations</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 lg:py-24 bg-reelipse-background">
      <SectionHeader title="Frequently asked questions" />

      <div className="section-container max-w-content-lg">
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="card group"
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <h3 className="text-lg font-instrument-serif text-reelipse-foreground pr-8">
                  {faq.q}
                </h3>
                <svg
                  className="w-5 h-5 text-reelipse-muted-1 transition-transform duration-200 group-open:rotate-180 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-reelipse-muted-1 animate-pr-rise">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-reelipse-surface-3 border-t border-reelipse-border">
      <div className="section-container py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="lg:col-span-1">
            <Link href="/" className="font-geist text-2xl font-medium text-reelipse-foreground mb-6 block">
              Reelipse
            </Link>
            <p className="text-reelipse-muted-1 text-base leading-relaxed max-w-xs">
              Everything about every movie and TV show, in one place. Trending and new releases, verdicts, episode guides, post-credit answers, watch orders and what you'll love next.
            </p>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-sm font-medium text-reelipse-foreground uppercase tracking-wider mb-6">Explore</h4>
            <nav className="space-y-3">
              {[
                'Trending this week',
                'In cinemas now',
                'Coming soon',
                'Trending TV shows',
                'Trending in India',
                'Absolute cinema',
                'Movies like...',
                'Mood picker',
              ].map((item, i) => (
                <Link key={i} href="#" className="text-reelipse-muted-1 text-sm transition-colors hover:text-reelipse-foreground block">
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-sm font-medium text-reelipse-foreground uppercase tracking-wider mb-6">Moods</h4>
            <div className="flex flex-wrap gap-3">
              {moodCategories.slice(0, 6).map((mood, i) => (
                <button key={i} className="button-secondary text-sm">
                  {mood.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-reelipse-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-reelipse-muted-1 text-sm">
            © 2024 Reelipse. Not affiliated with TMDB, Netflix, or any streaming service.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-reelipse-muted-1 text-sm transition-colors hover:text-reelipse-foreground">Privacy</a>
            <a href="#" className="text-reelipse-muted-1 text-sm transition-colors hover:text-reelipse-foreground">Terms</a>
            <a href="#" className="text-reelipse-muted-1 text-sm transition-colors hover:text-reelipse-foreground">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrendingSection />
        <CinemasSection />
        <ComingSoonSection />
        <TVShowsSection />
        <IndiaSection />
        <MoodSection />
        <DecideSection />
        <AbsoluteCinemaSection />
        <MoviesLikeSection />
        <GuideSection />
        <FAQSection />
        <Footer />
      </main>
    </>
  );
}