import React from 'react';
import { linkTo } from '@storybook/addon-links';

export default {
  title: 'Welcome',
};

export const ToStorybook = {
  name: 'to Storybook',
  render: () => (
    <main>
      <h1>Welcome to Storybook</h1>
      <button type="button" onClick={linkTo('Button')}>See the Button stories</button>
    </main>
  ),
};
