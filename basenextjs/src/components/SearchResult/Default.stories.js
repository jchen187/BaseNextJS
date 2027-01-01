import React from 'react';

import { SearchResult } from '.';

const question = 'Orbitkey Why do some things happen and not others';
const answerOLD = 'Connected Near Your Current Locations This is the answer';
const answer1 = [
  { text: 'Connected Near Your Current Locations This is the answer' },
];
const answer2 = [
  {
    text: 'Connected Near Your Current Locations This is the answer',
    code: 'var = 1',
  },
  {
    code: 'npm install test',
  },
  {
    text: 'NO Code attached',
  },
  {
    code: `onSubmit(e) {
  e.preventDefault();
  const job = {
    title: 'Developer',
    company: 'Facebook'
  };`,
  },
];
const tags = ['git', 'css', 'bash'];
const links = [
  'www.yahoo.com',
  'https://swapps.com/blog/creating-animations-with-gsap-greensock/',
];

export default {
  title: 'SearchResult - Default',
};

export const Default = {
  name: 'Default',
  render: () => <SearchResult question={question} answer={answer1} />,
};

export const QuestionOnly = {
  name: 'Question only',
  render: () => <SearchResult question={question} />,
};

export const AnswerOnly = {
  name: 'Answer only',
  render: () => <SearchResult answer={answer1} />,
};

export const SimpleQuestionWithAnswer = {
  name: 'Simple - Question with Answer',
  render: () => <SearchResult question={question} answer={answer1} />,
};

export const SimpleQuestionWithAnswerAndTags = {
  name: 'Simple - Question with Answer and Tags',
  render: () => <SearchResult question={question} tags={tags} answer={answer1} />,
};

export const SimpleQuestionWithAnswerAndCode = {
  name: 'Simple - Question with Answer and Code',
  render: () => <SearchResult question={question} answer={answer1} />,
};

export const HardQuestionWithAnswer = {
  name: 'Hard - Question with Answer',
  render: () => <SearchResult question={question} answer={answer2} />,
};

export const HardQuestionWithAnswerAndTags = {
  name: 'Hard - Question with Answer and Tags',
  render: () => <SearchResult question={question} tags={tags} answer={answer2} />,
};

export const HardQuestionWithAnswerAndCode = {
  name: 'Hard - Question with Answer and Code',
  render: () => <SearchResult question={question} answer={answer2} links={links} />,
};

export const Story2QuestionsWithAnswerAndCode = {
  name: '2 Questions with Answer and Code',
  render: () => (
    <>
      <SearchResult question={question} answer={answer1} tags={tags} links={links} />
      <SearchResult question={question} answer={answer2} tags={tags} />
    </>
  ),
};
