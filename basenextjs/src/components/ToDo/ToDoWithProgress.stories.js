import React from 'react';

import ToDoWithProgress from './ToDoWithProgress';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: 'ToDoWithProgress',
  decorators: [CenterDecorator],
};

export const Example1 = {
  name: 'Example 1',
  render: () => <ToDoWithProgress />,
};

export const Example2 = {
  name: 'Example 2',
  render: () => <ToDoWithProgress />,
};
