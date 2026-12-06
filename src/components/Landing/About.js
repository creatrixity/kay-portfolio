// @flow strict
import React, { useRef } from 'react';
import cx from 'classnames';
import { useIntersectionObserver } from '../../hooks';
import styles from './Landing.module.scss';

type Props = {
  children: React.ReactChildren,
};

const About = ({ children }: Props) => {
  const aboutRef = useRef();
  const entry = useIntersectionObserver(aboutRef, { freezeOnceVisible: true });
  const animateAboutTextIn = !!entry?.isIntersecting;

  return (
    <section className={cx(styles.About)} ref={aboutRef} id="about">
      <section className={cx([styles.container, styles['container--fullHeight']])}>
        <div className={styles.landing__About}>
          <section>
            <h1
              className={cx([styles.About__title, { 'animate__fadeInUp animate__animated': animateAboutTextIn }])}
              data-label="01."
            >
              About me
            </h1>
            <p
              className={cx([
                styles.About__intro,
                { 'animate__fadeInUp animate__animated animate__delay-1s': animateAboutTextIn },
              ])}
            >
              I’m Caleb (sometimes referred to as Kay) and I enjoy solving problems through code and design. I took an
              interest in web development in the aftermath of interest in gaming and the first moment I made Sonic run
              on my little 65k color Nokia mobile browser way back in early 2008 was magical for me.
            </p>
            <p
              className={cx([
                styles.About__intro,
                { 'animate__fadeInUp animate__animated animate__delay-1s': animateAboutTextIn },
              ])}
            >
              Today I’m an AI-native senior full-stack engineer based in Berlin, Germany. I build in React and
              TypeScript, cross into the backend with Node.js, Go and Kotlin when a feature needs it, and bring an
              infrastructure background in Kubernetes, Terraform and CI/CD.{' '}
            </p>
            <p
              className={cx([
                styles.About__intro,
                { 'animate__fadeInUp animate__animated animate__delay-1s': animateAboutTextIn },
              ])}
            >
              At Delivery Hero I work on the portal vendors use to run their business: the frontend of an AI business
              assistant, an embeddable AI summary component, and the micro-frontend platform underneath. Before that I
              migrated business onboarding from AngularJS to React at Paystack, built a notification system for SMS,
              email, mobile and point-of-sale clients at Kudi (now Nomba), and worked on Kubernetes infrastructure and CI/CD as a DevOps
              engineer.{' '}
            </p>

            <p
              className={cx([
                styles.About__intro,
                { 'animate__fadeInUp animate__animated animate__delay-2s': animateAboutTextIn },
              ])}
            >
              I also enjoy sharing what I learn, so you really should{' '}
              <a className="with-underline" href="/articles">
                read my blog
              </a>{' '}
              where I write about React and Node.js, including articles I wrote as a technical author for the LogRocket
              Blog.
            </p>
          </section>
        </div>
      </section>
    </section>
  );
};

export default About;
