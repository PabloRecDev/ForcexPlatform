'use client';

import * as React from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { cn } from '@/lib/utils';

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Root className={cn('grid gap-3', className)} {...props} ref={ref} />
));
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Item
    ref={ref}
    className={cn(
      'aspect-square size-[18px] shrink-0 rounded-full border-2 border-zinc-300 bg-white text-zinc-950 outline-none transition-colors',
      'focus-visible:ring-2 focus-visible:ring-[#2F9E6B]/25',
      'disabled:cursor-not-allowed disabled:opacity-50',
      'data-[state=checked]:border-[#2F9E6B]',
      className
    )}
    {...props}
  >
    <RadioGroupPrimitive.Indicator className="relative flex size-full items-center justify-center after:block after:size-2.5 after:rounded-full after:bg-[#2F9E6B]" />
  </RadioGroupPrimitive.Item>
));
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { RadioGroup, RadioGroupItem };
