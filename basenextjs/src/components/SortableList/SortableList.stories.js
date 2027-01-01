import React from 'react';

import SortableList from './SortableList';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: 'SortableList',
  decorators: [CenterDecorator],
};

export const Example1Div = {
  name: 'Example 1 - Div',
  render: () => (
    <SortableList>
      <li>item 1</li>
      <li>item 2</li>
      <li>item 3</li>
    </SortableList>
  ),
};

export const Example1Ul = {
  name: 'Example 1 - Ul',
  render: () => (
    <SortableList enclosingComponent="li">
      <li>item 1</li>
      <li>item 2</li>
      <li>item 3</li>
    </SortableList>
  ),
};

export const Example1UlWithBorder = {
  name: 'Example 1 - Ul With Border',
  render: () => (
    <SortableList enclosingComponent="li">
      <div>Item With Border</div>
      <div>Item With Border</div>
    </SortableList>
  ),
};

export const EmptyList = {
  name: 'Empty List',
  render: () => <SortableList />,
};
