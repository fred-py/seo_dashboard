import * as React from 'react';
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu'

// Dropdown documentation:
// https://ui.shadcn.com/docs/components/base/dropdown-menu

const DropDown = ({ 
    label,
    trigger,
    menu,
    value,
    onValueChange
}) => {
    const [open, setOpen] = React.useState(false);

    const handleSelect = (newValue) => {
        // Close dropwdown after click
        onValueChange(newValue);
        setOpen(false); 
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant='outline'>{trigger}</Button>} />
            <DropdownMenuContent className='w-48'>
                <DropdownMenuGroup>
                    <DropdownMenuLabel>{label}</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={value} onValueChange={handleSelect}>
                        {menu.map((item) => (
                            <DropdownMenuRadioItem key={item} value={item}>
                                {item}
                            </DropdownMenuRadioItem>
                        ))}
                    </DropdownMenuRadioGroup>
                
                </DropdownMenuGroup>
            </DropdownMenuContent>    
        </DropdownMenu>
    );
};

export default DropDown