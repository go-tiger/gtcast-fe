import { type ComponentProps, useId } from 'react';

type Props = Omit<ComponentProps<'textarea'>, 'value'> & {
  label: string;
  value: string;
  maxLength: number;
  help?: string;
  error?: string | null;
};

export default function TextArea({ label, value, maxLength, help, error, id, ...rest }: Props) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helpId = `${inputId}-help`;

  return (
    <div className='field'>
      <label className='field-label' htmlFor={inputId}>
        {label}
      </label>
      <textarea
        rows={3}
        {...rest}
        id={inputId}
        className='in in-area'
        value={value}
        maxLength={maxLength}
        aria-describedby={helpId}
        aria-invalid={error ? true : undefined}
      />
      <div className='field-foot'>
        <p className={error ? 'field-help field-error' : 'field-help'} id={helpId} role={error ? 'alert' : undefined}>
          {error ?? help}
        </p>
        <span className='field-count'>
          {value.length}/{maxLength}
        </span>
      </div>
    </div>
  );
}
