import React from 'react';

import <%= componentName %> from './<%= componentName %>';
import globalStyles from './styles.scss';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: '<%= componentName %>',
  decorators: [CenterDecorator],
};

export const DefaultWithGlobalStyles = {
  render: () => <div className={globalStyles.test}><<%= componentName %> /></div>,
};

export const Version1 = {
  render: () => <<%= componentName %> />,
};

export const Version2 = {
  render: () => <<%= componentName %> />,
};
