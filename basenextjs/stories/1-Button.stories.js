import React from 'react';
import { action } from 'storybook/actions';

import { SearchResult } from '../src/components/SearchResult';

import '../src/styles/prism.css';

export default {
  title: 'Button',
};

export const Text = () => <button type="button" onClick={action('clicked')}>Hello Button</button>;

export const Emoji = () => (
  <button type="button" onClick={action('clicked')}>
    <span role="img" aria-label="so cool">
      😀 😎 👍 💯
    </span>
  </button>
);

export const PrismEx = () => (
  <div>
    <pre className="asdasd">
      <code className="language-javascript">
        var data = 12
      </code>
    </pre>
    <pre className="asdasd">
      <code className="">
        var data = 12
      </code>
    </pre>
    -----
    {/*
    */}
    <p className="orange">Using Regular CSS</p>
    <p className="blue">Using Regular SCSS</p>
    -----
    <SearchResult
      question="what is this"
      answer={[{ text: 'the answer', code: 'some code' }]}
    />
  </div>
);
