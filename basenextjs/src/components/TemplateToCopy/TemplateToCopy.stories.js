import React from 'react';

import TemplateToCopy from './TemplateToCopy';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: 'TemplateToCopy',
  decorators: [CenterDecorator],
};

export const Example1 = {
  name: 'Example 1',
  render: () => <TemplateToCopy />,
};

export const Example2 = {
  name: 'Example 2',
  render: () => <TemplateToCopy />,
};
