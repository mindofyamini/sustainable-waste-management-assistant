import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>About EcoSmart</h1>
      <div className={styles.content}>
        <p>
          EcoSmart is a cutting-edge Generative AI platform designed to revolutionize how individuals and organizations manage waste.
        </p>
        <p>
          By leveraging the power of advanced large language models (LLMs) and computer vision, we provide instantaneous, highly accurate sorting instructions for any waste item.
        </p>
        <h2>Our Mission</h2>
        <p>
          To eliminate recycling confusion and divert useful materials away from landfills, accelerating the transition towards a circular economy.
        </p>
      </div>
    </div>
  );
};

export default About;
