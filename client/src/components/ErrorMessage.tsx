import '../styles/message.css';

interface ErrorMessageProps {
  message: string;
}

function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <p className="message message_error" role="alert">
      {message}
    </p>
  );
}

export default ErrorMessage;