import React from 'react';

import { Translation } from '.';

const from1 = 'how are you';
const to1 = 'como estas';
const tags1 = ['Greeting', 'Directions'];

const from2 = 'this is _________';
const to2 = 'ella es ________';
const options2 = [{
  english: 'red',
  spanish: 'rojo',
}];

export default {
  title: 'SearchResult - Translation',
};

export const Story1FromOnly = {
  name: '1 - From Only',
  render: () => <Translation from={from1} />,
};

export const Story1FromAndToOnly = {
  name: '1 - From and To only',
  render: () => <Translation from={from1} to={to1} />,
};

export const Story1WithTagsToo = {
  name: '1 - With Tags Too',
  render: () => <Translation from={from1} to={to1} tags={tags1} />,
};

export const Story2FromOnly = {
  name: '2 - From Only',
  render: () => <Translation from={from2} />,
};

export const Story2FromAndToOnly = {
  name: '2 - From and To only',
  render: () => <Translation from={from2} to={to2} />,
};

export const Story2WithOptionsToo = {
  name: '2 - With Options Too',
  render: () => <Translation from={from2} to={to2} options={options2} />,
};
