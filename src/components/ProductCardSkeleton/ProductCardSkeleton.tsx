import styles from './ProductCardSkeleton.module.scss';

export function ProductCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.block} ${styles.media}`} />
      <div className={`${styles.block} ${styles.line}`} />
      <div className={`${styles.block} ${styles.lineShort}`} />
      <div className={`${styles.block} ${styles.price}`} />
      <div className={styles.specs}>
        <div className={`${styles.block} ${styles.spec}`} />
        <div className={`${styles.block} ${styles.spec}`} />
        <div className={`${styles.block} ${styles.spec}`} />
      </div>
      <div className={`${styles.block} ${styles.button}`} />
    </div>
  );
}
