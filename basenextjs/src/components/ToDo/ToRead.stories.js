import React from 'react';

import ToRead from './ToRead';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: 'ToRead',
  decorators: [CenterDecorator],
};

export const Example1 = {
  name: 'Example 1',
  render: () => <ToRead />,
};

export const Example2 = {
  name: 'Example 2',
  render: () => <ToRead />,
};
