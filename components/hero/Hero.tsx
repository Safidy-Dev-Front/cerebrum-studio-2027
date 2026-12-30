import Image from "next/image";
import Link from "next/link";
import statue from "@/public/images/hero-statue.jpg";
import { Monogram, Wordmark } from "./Logos";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <div className={styles.hero}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo} aria-label="Cerebrum Studio, accueil">
          <Monogram />
        </Link>
        <p className={styles.name}>
          Cerebrum
          <br />
          Studio
        </p>
        <div className={styles.intro}>
          <p>
            Studio de developpement
            <br />
            creatif et interactive
          </p>
          <p>
            Studio de developpement
            <br />
            creatif et interactive
          </p>
        </div>
        <button type="button" className={styles.menu}>
          Menu
        </button>
      </header>

      <h1 className={styles.title}>
        <Wordmark />
      </h1>

      <div className={styles.visual}>
        <Image
          src={statue}
          alt="Buste de statue antique couronné de fleurs, dans une lumière rosée"
          fill
          preload
          sizes="(min-width: 768px) 33vw, 70vw"
        />
      </div>
    </div>
  );
}
