import styled from 'styled-components';
import { ReactNode } from 'react';
import { color, value } from '../../../styles/tokens';

interface ItemProps {
  title?: string;
  children?: ReactNode;
}

const Container = styled.div`
  display: flex;
  flex-direction: column;

  padding: 12px;

  background: ${color('surfaceRaised', 0.85)};
  border: 1px solid ${color('border', 1)};
  border-radius: ${value('radiusSm')};

  transition: border-color 0.15s ease;

  &:hover {
    border-color: ${color('accent', 0.35)};
  }
`;

const Title = styled.span`
  display: flex;
  align-items: center;
  gap: 7px;

  color: ${color('text', 1)};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;

  /* accent tick */
  &::before {
    content: '';

    width: 3px;
    height: 11px;

    flex-shrink: 0;

    border-radius: 2px;
    background: ${color('accent', 1)};
  }
`;

const Inputs = styled.div<{ spaced: boolean }>`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 12px;

  margin-top: ${({ spaced }) => (spaced ? '12px' : '0')};
`;

const Item: React.FC<ItemProps> = ({ children, title }) => {
  return (
    <Container>
      {title && <Title>{title}</Title>}
      <Inputs spaced={!!title}>{children}</Inputs>
    </Container>
  );
};

export default Item;
