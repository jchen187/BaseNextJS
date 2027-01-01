import React from 'react';

import Accordion from './Accordion';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: 'Accordion',
  decorators: [CenterDecorator],
};

export const Example1 = {
  name: 'Example 1',
  render: () => <Accordion />,
};

export const Example2 = {
  name: 'Example 2',
  render: () => <Accordion />,
};
