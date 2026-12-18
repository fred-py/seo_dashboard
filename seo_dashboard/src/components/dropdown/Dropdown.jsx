import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';


// Dropdown documentation:
// https://ui.shadcn.com/docs/components/base/dropdown-menu
const DropDown = ({ 
    label,
    trigger,
    menu,
    value,
    onValueChange,
    formatLabel = (string) => string,
    // formatLabel prop allows for multiple formatters
    // to be used depending on what DropDown component
    // is being used for.
    // Eg. formatting services and location strings
}) => {
    const [open, setOpen] = React.useState(false);

    const handleSelect = (newValue) => {
        onValueChange(newValue)
        setOpen(false);
    }
    console.log('dropdown value:', value, 'items:', menu);
    return (
        // open & onOpenChange are props from DropDownMenu
        <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger render={<Button variant='outline'>{trigger}</Button>} />
            <DropdownMenuContent className='w-48' align='start'>
                <DropdownMenuGroup>
                    <DropdownMenuLabel>{label}</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={value} onValueChange={handleSelect}>
                        {menu.map((item) => (
                            <DropdownMenuRadioItem key={item} value={item}>
                                {formatLabel(item)}
                            </DropdownMenuRadioItem>
                        ))}
                    </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
            </DropdownMenuContent>    
        </DropdownMenu>
    );
};

export default DropDown