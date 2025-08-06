import React from 'react';
import { cn } from '../../../../lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pending?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, type, pending , ...props }, ref) => {
    return (
      <button
        {...props}
        ref={ref}
        disabled={pending}
        type={type}
        className={cn(`btn justify-center w-full`, className)}
      >
        <div className="flex justify-center items-center gap-2 w-full">
          {/* {pending ? <div className='inline-block w-[25px] h-[25px] rounded-full border-[5px] border-t-black/20 animate-spin border-r-black/20'>
          </div> : null} */}
          {/* {pending ? <i className="ki-filled ki-abstract-35 flex items-center h-full animate-spin" /> : null} */}
          {pending ? <i className="ki-filled ki-abstract-35 flex items-center h-full animate-spin" /> : null}

          {props.children}
        </div>
      </button>
    )
  }
)

Button.displayName = "Button"

export { Button }