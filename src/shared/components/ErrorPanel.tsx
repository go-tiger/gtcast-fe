import Button from '@/shared/components/Button';

type Props = {
  title: string;
  description: string;
  onRetry: () => void;
};

export default function ErrorPanel({ title, description, onRetry }: Props) {
  return (
    <div className='error-panel' role='alert'>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <Button onClick={onRetry}>다시 시도</Button>
    </div>
  );
}
