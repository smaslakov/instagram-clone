import { formatNumbers } from '@/utils/formatNumber';
import { StatItemProps } from '@/app/(protected)/profile/types/statItemProps';

export function StatItem({ label, value }: StatItemProps) {
  return (
    <div>
      <span className="text-lg font-medium">{formatNumbers(value)}</span>{' '}
      <span className="text-sm font-light">{label}</span>
    </div>
  );
}
