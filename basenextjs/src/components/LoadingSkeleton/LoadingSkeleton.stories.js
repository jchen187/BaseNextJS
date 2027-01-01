import React from 'react';

import LoadingSkeleton from './LoadingSkeleton';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: 'LoadingSkeleton',
  decorators: [CenterDecorator],
};

export const Translation = {
  name: 'Translation',
  render: () => <LoadingSkeleton />,
};

export const SearchResult = {
  name: 'Search Result',
  render: () => <LoadingSkeleton />,
};
