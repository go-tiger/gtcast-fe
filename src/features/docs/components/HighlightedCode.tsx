import CodeBlock from '@/shared/components/CodeBlock';

const TOKEN = /("[^"\n]*"|(?:\/\/|#).*|\b(?:import|from|const|if|return)\b)/g;

export default function HighlightedCode({ code }: { code: string }) {
  return (
    <CodeBlock copyValue={code}>
      {code.split(TOKEN).map((part, index) => {
        if (index % 2 === 0) return part;
        return (
          <span key={index} className={part.startsWith('"') ? 'str' : 'kw'}>
            {part}
          </span>
        );
      })}
    </CodeBlock>
  );
}
