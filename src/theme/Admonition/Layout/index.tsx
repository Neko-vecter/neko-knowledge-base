import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';

import type {Props} from '@theme/Admonition/Layout';

import styles from './styles.module.css';

function AdmonitionContainer({
  type,
  className,
  children,
  id,
}: Pick<Props, 'type' | 'className' | 'id'> & {children: ReactNode}) {
  return (
    <div
      className={clsx(
        ThemeClassNames.common.admonition,
        ThemeClassNames.common.admonitionType(type),
        styles.admonition,
        className,
      )}
      id={id}>
      {children}
    </div>
  );
}

function AdmonitionHeading({title}: Pick<Props, 'title'>) {
  return title ? (
    <div className={styles.admonitionHeading}>{title}</div>
  ) : null;
}

function AdmonitionContent({children}: Pick<Props, 'children'>) {
  return children ? (
    <div className={styles.admonitionContent}>{children}</div>
  ) : null;
}

export default function AdmonitionLayout(props: Props): ReactNode {
  const {type, icon, title, children, className, id} = props;

  return (
    <AdmonitionContainer type={type} className={className} id={id}>
      {icon ? (
        <span className={styles.admonitionIcon}>{icon}</span>
      ) : null}

      <div className={styles.admonitionBody}>
        <AdmonitionHeading title={title} />
        <AdmonitionContent>{children}</AdmonitionContent>
      </div>
    </AdmonitionContainer>
  );
}
