import React from 'react';
import { Cog8ToothIcon } from '@heroicons/react/24/solid';

interface ParametersComponentProps {
  onClick?: () => void;
}

const ParametersComponent: React.FC<ParametersComponentProps> = ({ onClick }) => (
  <button onClick={onClick}>
    <span>
      <Cog8ToothIcon className="absolute rounded-full left-0 bottom-0 m-1 size-10 cursor-pointer text-green-breezy hover:text-container-breezy hover:bg-green-breezy transition duration-300" />
    </span>
  </button>
);

export default ParametersComponent;
