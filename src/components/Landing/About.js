// @flow strict
import React from 'react';
import { Link } from 'gatsby';
import Reveal from '../Site/Reveal';
import Factlet from '../Site/Factlet';
import styles from './Landing.module.scss';

const About = () => (
  <section id="about" className={styles.section} aria-labelledby="about-title">
    <div className={`container ${styles.aboutGrid}`}>
      <Reveal className={styles.aboutText}>
        <header className={styles.sectionHead}>
          <span className="section-mark">§ I · About</span>
          <h2 id="about-title" className={styles.sectionTitle}>
            A little about me.
          </h2>
        </header>
        <div className={styles.prose}>
        <p>
          I’m Caleb (sometimes Kay), and I enjoy solving problems through code and design. I took an interest in web
          development in the aftermath of an interest in gaming, and the first moment I made Sonic run on my little 65k
          colour Nokia mobile browser, way back in early 2008, was magical for me.
        </p>
        <p>
          Today I’m an AI-native senior full-stack engineer based in Berlin, Germany. I build in React and TypeScript,
          cross into the backend with Node.js, Go and Kotlin when a feature needs it, and bring an infrastructure
          background in Kubernetes, Terraform and CI/CD.
        </p>
        <p>
          At Delivery Hero I work on the portal vendors use to run their business: the frontend of an AI business
          assistant, an embeddable AI summary component, and the micro-frontend platform underneath. Before that I
          migrated business onboarding from AngularJS to React at Paystack, built a notification system for SMS, email,
          mobile and point-of-sale clients at Kudi (now Nomba), and worked on Kubernetes infrastructure and CI/CD as a
          DevOps engineer.
        </p>
        <p>
          I also enjoy sharing what I learn. <Link to="/articles">Read my articles</Link> on React and Node.js,
          including pieces I wrote as a technical author for the LogRocket Blog.
        </p>
        </div>
      </Reveal>
      <div className={styles.aboutMirror}>
        <Factlet />
      </div>
    </div>
  </section>
);

export default About;
