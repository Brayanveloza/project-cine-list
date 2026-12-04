import '../styles/message.css';

interface EmptyStateProps {
  message: string;
}

function EmptyState({ message }: EmptyStateProps) {
  return <p className="message">{message}</p>;
}

export default EmptyState;