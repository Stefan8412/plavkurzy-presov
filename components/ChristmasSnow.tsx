import styles from "./ChristmasSnow.module.css";

const flakes = [4, 12, 19, 28, 36, 44, 52, 61, 69, 78, 87, 94];

export default function ChristmasSnow() {
  return (
    <div aria-hidden="true" className={styles.snow}>
      {flakes.map((position, index) => (
        <span
          key={position}
          className={styles.flake}
          style={{
            left: `${position}%`,
            animationDelay: `${(index % 4) * 0.3}s`,
            animationDuration: `${3 + (index % 3) * 0.5}s`,
            fontSize: `${10 + (index % 3) * 4}px`,
          }}
        >
          {index % 3 === 0 ? "❄" : "•"}
        </span>
      ))}
    </div>
  );
}
