import * as React from 'react';
import { Button } from '@/components/ui/button'


const DropDown = ({ trigger, menu}) => {
    const [open, setOpen] = React.useState(false);

    

    return (
        <div className='dropdown'>
            <Button type='button' onClick={() => setOpen(!open)}>
                {trigger}
            </Button>
            {/* ? if open true... : if false...   */}
            {open && (
                <ul className='menu' onClick={() => setOpen(false)}>
                    {menu}
                </ul>
            )}
        </div>
    );
};

export default DropDown