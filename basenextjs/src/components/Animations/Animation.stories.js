import React from 'react';

import LinePatternAnimation from './LinePatternAnimation';
import SolidPatternAnimation from './SolidPatternAnimation';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: 'Animation',
  decorators: [CenterDecorator],
};

export const Line = {
  name: 'Line',
  render: () => <LinePatternAnimation />,
};

export const LineOnRepeat = {
  name: 'Line on Repeat',
  render: () => <LinePatternAnimation repeat />,
};

export const Solid = {
  name: 'Solid',
  render: () => <SolidPatternAnimation />,
};

export const SolidOnRepeat = {
  name: 'Solid on Repeat',
  render: () => <SolidPatternAnimation repeat />,
};

export const Multiple = {
  name: 'Multiple',
  render: () => (
    <>
      <SolidPatternAnimation repeat />
      <SolidPatternAnimation repeat />
      <LinePatternAnimation repeat />
    </>
  ),
};

export const ToDoMultipleAnimatingAtDifferentTimesMaybeAddScrolling = {
  name: 'ToDo - Multiple Animating At Different Times - Maybe Add Scrolling?',
  render: () => (
    <>
      <SolidPatternAnimation repeat />
      <LinePatternAnimation repeat />
    </>
  ),
};
