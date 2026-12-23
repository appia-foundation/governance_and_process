import MDXComponents from '@theme-original/MDXComponents';
import {Summary, Flow, Cards, Facts, Decision} from '@site/src/components/Visual';
import A from '@site/src/components/MDXA';

// Make the visual components available on every page without imports.
export default {...MDXComponents, a: A, Summary, Flow, Cards, Facts, Decision};
