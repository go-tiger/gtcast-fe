import { type ComponentProps, type ReactNode, useId } from 'react';

type Props = ComponentProps<'input'> & {
  label: string;
  help?: ReactNode;
  mono?: boolean;
  action?: ReactNode;
};

export default function TextField({ label, help, mono, action, id, ...rest }: Props) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helpId = `${inputId}-help`;

  return (
    <div className='field'>
      <label className='field-label' htmlFor={inputId}>
        {label}
      </label>
      <div className='field-row'>
        <input {...rest} id={inputId} className={mono ? 'in mono' : 'in'} aria-describedby={helpId} />
        {action}
      </div>
      <p className='field-help' id={helpId}>
        {help}
      </p>
    </div>
  );
}
