// @flow strict
import React from 'react';
import cx from 'classnames';
import PageHeader from '../Articles/PageHeader';
import styles from './Page.module.scss';

type Props = {
  title?: string,
  mark?: string,
  intro?: string,
  prose?: boolean,
  children: React.Node,
};

const Page = ({ title, mark, intro, prose = false, children }: Props) => (
  <div className={cx('container', styles.page)}>
    {title && <PageHeader mark={mark} title={title} intro={intro} />}
    <div className={cx(styles.body, { [styles.prose]: prose })}>{children}</div>
  </div>
);

export default Page;
