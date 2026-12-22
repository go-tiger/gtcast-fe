import Button from '@/shared/components/Button';

type Props = {
  tone?: 'default' | 'danger';
  message: string;
  confirmLabel: string;
  pending?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmPanel({ tone = 'default', message, confirmLabel, pending, onConfirm, onCancel }: Props) {
  const danger = tone === 'danger';

  return (
    <div className={danger ? 'confirm confirm-danger' : 'confirm'} role='alert'>
      <p>{message}</p>
      <div className='confirm-actions'>
        <Button variant={danger ? 'danger' : 'default'} disabled={pending} onClick={onConfirm}>
          {confirmLabel}
        </Button>
        <Button variant='quiet' onClick={onCancel}>
          취소
        </Button>
      </div>
    </div>
  );
}
