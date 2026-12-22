import Button from '@/shared/components/Button';
import CopyButton from '@/shared/components/CopyButton';

type Props = {
  title?: string;
  message: string;
  value: string;
  onDismiss: () => void;
};

export default function OneTimeSecret({ title, message, value, onDismiss }: Props) {
  return (
    <div className='secret'>
      {title && <h2>{title}</h2>}
      <p>{message}</p>
      <div className='secret-row'>
        <code className='secret-value'>{value}</code>
        <CopyButton key={value} value={value} />
        <Button variant='quiet' onClick={onDismiss}>
          저장했어요
        </Button>
      </div>
    </div>
  );
}
