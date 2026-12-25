import type { FilterOption } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface FilterSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
  allLabel?: string;
  ariaLabel: string;
  className?: string;
  testId: string;
}

export const FilterSelect = ({ value, onChange, options, allLabel, ariaLabel, className, testId }: FilterSelectProps) => (
  <Select value={value} onValueChange={onChange}>
    <SelectTrigger aria-label={ariaLabel} className={cn('h-10 w-full bg-white sm:w-44', className)} data-testid={testId}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {allLabel && <SelectItem value="all">{allLabel}</SelectItem>}
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
