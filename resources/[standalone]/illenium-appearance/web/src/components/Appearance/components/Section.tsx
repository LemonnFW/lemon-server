import { ReactNode } from 'react';
import styled from 'styled-components';

interface SectionProps {
  /** Rendered by the panel header now that categories live in the icon rail. */
  title?: string;
  deps?: any[];
  children?: ReactNode;
}

const Container = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 10px;

  user-select: none;
`;

/**
 * A category is opened from the rail, so a section is no longer a collapsible
 * accordion - it is simply the stack of cards shown inside the active panel.
 */
const Section: React.FC<SectionProps> = ({ children }) => {
  return <Container>{children}</Container>;
};

export default Section;
