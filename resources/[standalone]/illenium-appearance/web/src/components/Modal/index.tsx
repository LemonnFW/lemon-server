import { Wrapper, Card, Buttons } from './styles';

interface ModalProps {
  title: string;
  description: string;
  accept: string;
  decline: string;
  handleAccept: () => Promise<void> | void;
  handleDecline: () => Promise<void> | void;
}

const Modal = ({ title, description, accept, decline, handleAccept, handleDecline }: ModalProps) => {
  return (
    <Wrapper>
      <Card>
        <p>{title}</p>
        <span>{description}</span>
        <Buttons>
          <button type="button" className="accept" onClick={handleAccept}>
            {accept}
          </button>
          <button type="button" className="decline" onClick={handleDecline}>
            {decline}
          </button>
        </Buttons>
      </Card>
    </Wrapper>
  );
};

export default Modal;
