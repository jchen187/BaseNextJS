import _ from 'lodash';
import Fuse from 'fuse.js';
import React from 'react';
import Head from 'next/head';

import { SearchResult } from '../../components/SearchResult';

import '../../javascript/prismPlugins';
import list from '../../data/codeList';

const options = {
  shouldSort: true,
  threshold: 0.6,
  location: 0,
  distance: 100,
  maxPatternLength: 32,
  minMatchCharLength: 1,
  keys: [
    'question',
    'answer.text',
    'answer.code',
  ],
};

class Search extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      query: '',
    };
    this.updateSearch = this.updateSearch.bind(this);
  }

  updateSearch(event) {
    this.setState({ query: event.target.value });
  }

  render() {
    const fuse = new Fuse(list, options); // "list" is the item array
    // An empty query matches everything in fuse 7, so skip the search
    const displayResults = this.state.query ? fuse.search(this.state.query) : [];

    // Prevents lag since we dont have to render all the results
    const top10displayResults = _.take(displayResults, 10);

    return (
      <div className="container">
        <Head>
          <title>Create Next App</title>
          <link rel="icon" href="/favicon.ico" />
        </Head>

        <main>
          <h1 className="title">
            Explain
            {' '}
            <a href="https://nextjs.org">This</a>
          </h1>
          <ul className="description">
            <li>Todo</li>
            <li>Update keys for translation</li>
            <li>Use api to fetch results</li>
            <li>get plugin that properly shifts the code to the left</li>
          </ul>

          <div className="inputContainer">
            <input
              type="text"
              className="input"
              placeholder="What do you want to search?"
              onChange={this.updateSearch}
            />
          </div>

          { _.map(top10displayResults, (item) => {
            const {
              question,
              answer,
              tags,
              resources,
            } = item.item;
            return (
              <SearchResult
                key={question}
                question={question}
                answer={answer}
                tags={tags}
                links={resources}
              />
            );
          })}

        </main>
      </div>
    );
  }
}

export default Search;
