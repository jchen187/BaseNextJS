import React from 'react';

import '../../javascript/prismPlugins.js';
import '../../javascript/prismPluginsCSS.js';

import CodeBlock from './CodeBlock';

const styles = {
  textAlign: 'center',
};
const CenterDecorator = (Story) => <div style={styles}><Story /></div>;

const js = 'js';
const css = 'css';
const bash = 'bash';
const jsCode1 = 'var code = 1';
const jsCode2 = `
import React from "react"
import Prism from "prismjs"

export class PrismCode extends React.Component {
  constructor(props) {
    super(props)
    this.ref = React.createRef()
  }

  componentDidMount() {
    this.highlight()
  }

  componentDidUpdate() {
    this.highlight()
  }

  highlight = () => {
    if (this.ref && this.ref.current) {
      Prism.highlightElement(this.ref.current)
    }
  }

  render() {
    const { code, plugins, language } = this.props
    return (
      <pre className={!plugins ? "" : plugins.join(" ")}>
        <code ref={this.ref} className={\`language-\${language}\`}>
          {code.trim()}
        </code>
      </pre>
    )
  }
}
`;
const cssCode = 'color: red';
const bashCode = 'npm install lodash';
const bashCode2 = `
ls -la
Desktop
Documents`;
const plugins = ['line-numbers'];

export default {
  title: 'CodeBlock',
  decorators: [CenterDecorator],
};

export const JSShort = {
  name: 'JS Short',
  render: () => <CodeBlock code={jsCode1} language={js} />,
};

export const JSLong = {
  name: 'JS Long',
  render: () => <CodeBlock code={jsCode2} language={js} />,
};

export const JSLongWithLineNumbers = {
  name: 'JS Long with Line Numbers',
  render: () => <CodeBlock code={jsCode2} plugins={plugins} language={js} />,
};

export const CSS = {
  name: 'CSS',
  render: () => <CodeBlock code={cssCode} language={css} />,
};

export const Bash = {
  name: 'Bash',
  render: () => <CodeBlock plugins={['command-line']} code={bashCode} language={bash} />,
};

export const BashWithOutput = {
  name: 'Bash With Output',
  render: () => <CodeBlock plugins={['command-line']} code={bashCode2} language={bash} dataUser="johnny" dataOutput="2" />,
};

export const Multiple = {
  name: 'Multiple',
  render: () => (
    <>
      <CodeBlock code={jsCode1} language={js} />
      <CodeBlock code={cssCode} language={css} />
    </>
  ),
};
