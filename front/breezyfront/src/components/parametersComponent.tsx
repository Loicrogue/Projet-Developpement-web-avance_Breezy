import React from 'react';
import { Cog8ToothIcon } from '@heroicons/react/24/solid';

interface ParametersComponentProps {
    onClick?: () => void;
}

const ParametersComponent: React.FC<ParametersComponentProps> = ({ onClick }) => (
    <button onClick={onClick}>
        <span>
            <Cog8ToothIcon className="rounded-full m-1 size-10 cursor-pointer text-green-breezy hover:text-white hover:bg-green-breezy transition duration-300 hover:animate-spin" />
        </span>
    </button>
);

export default ParametersComponent;