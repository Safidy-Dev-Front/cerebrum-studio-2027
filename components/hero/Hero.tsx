import Image from "next/image";
import Link from "next/link";
import slide1 from "@/public/images/hero-1.jpg";
import slide2 from "@/public/images/hero-2.jpg";
import slide3 from "@/public/images/hero-3.jpg";
import statue from "@/public/images/hero-statue.jpg";
import HeroIntro from "./HeroIntro";
import { Monogram, Wordmark } from "./Logos";
import styles from "./Hero.module.scss";

// Ordre d'apparition : la dernière image est celle qui reste affichée.
// Les trois premières sont provisoires et purement décoratives (alt vide).
const SLIDES = [
  { src: slide1, alt: "" },
  { src: slide2, alt: "" },
  { src: slide3, alt: "" },
  { src: statue, alt: "Buste de statue antique couronné de fleurs, dans une lumière rosée" },
];

function Line({ children }: { children: React.ReactNode }) {
  return (
    <span className={styles.mask}>
      <span data-hero="line">{children}</span>
    </span>
  );
}

export default function Hero() {
  return (
    <HeroIntro className={styles.hero}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo} aria-label="Cerebrum Studio, accueil">
          <Line>
            <Monogram />
          </Line>
        </Link>
        <p className={styles.name}>
          <Line>Cerebrum</Line> <Line>Studio</Line>
        </p>
        <div className={styles.intro}>
          <p>
            <Line>Studio de developpement</Line> <Line>creatif et interactive</Line>
          </p>
          <p>
            <Line>Studio de developpement</Line> <Line>creatif et interactive</Line>
          </p>
        </div>
        <button type="button" className={styles.menu}>
          <Line>Menu</Line>
        </button>
      </header>

      <h1 className={styles.title}>
        <Wordmark />
      </h1>

      <div className={styles.visual}>
        {SLIDES.map(({ src, alt }) => (
          <div key={src.src} className={styles.slide} data-hero="slide">
            <Image src={src} alt={alt} fill loading="eager" sizes="(min-width: 768px) 33vw, 70vw" />
          </div>
        ))}
      </div>
    </HeroIntro>
  );
}
