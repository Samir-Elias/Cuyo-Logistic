import { waLink } from '@/data/site';
import { WaIcon } from '@/components/icons';

export default function WaFloat({ waText }: { waText?: string }) {
  const url = waLink(waText);
  return (
    <a className="wa-float" href={url} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
      <WaIcon size={28} />
    </a>
  );
}
