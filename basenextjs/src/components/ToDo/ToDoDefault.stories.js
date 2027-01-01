import React from 'react';

import ToDoDefault from './ToDoDefault';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: 'ToDoDefault',
  decorators: [CenterDecorator],
};

export const Example1 = {
  name: 'Example 1',
  render: () => <ToDoDefault />,
};

export const Example2 = {
  name: 'Example 2',
  render: () => <ToDoDefault />,
};
