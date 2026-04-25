// src/views/Produk/HeroSection.tsx

import styles from "./produk.module.css";

const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <h1 className={styles.heroTitle}>Produk Kami</h1>
      <p className={styles.heroSubtitle}>
        Temukan berbagai produk berkualitas dengan harga terbaik
      </p>
    </section>
  );
};

export default HeroSection;