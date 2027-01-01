import React from 'react';

import Image from './Image';

// This does not work
// import chinchilla from '/chinchilla1.jpg';
import chinchillaImage from '../../../public/chinchilla1.jpg';
import testImage from '../../../public/test.jpg';

// Static image imports are objects in Next.js, so grab the url
const chinchilla = chinchillaImage.src;
const test = testImage.src;

const styles = {
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

export default {
  title: 'Image',
  decorators: [CenterDecorator],
};

export const Chinchilla = {
  name: 'chinchilla',
  render: () => (
    <Image
      defaultSrc={chinchilla}
      mobile={test}
      tablet={chinchilla}
      desktop={test}
    />
  ),
};

export const Test = {
  name: 'Test',
  render: () => <Image defaultSrc={test} />,
};
