import React from 'react';
import { ArrowUturnLeftIcon } from '@heroicons/react/24/solid';
import { useNavigate } from 'react-router-dom';

interface ModalProps {
  isOpen: boolean;
  height?: string;
  width?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalComponent: React.FC<ModalProps> = ({ isOpen, height = '90%', width = '95%', onClose, children }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={() => navigate(0)}
    >
      <div
        className="bg-child-container-breezy rounded-lg shadow-lg relative flex flex-col"
        style={{ width, height }}
        onClick={e => e.stopPropagation()}
      >
        <div className="p-4 relative">
          <button className="absolute top-2 left-2 text-gray-500 hover:text-black" onClick={onClose}>
            <ArrowUturnLeftIcon className="size-8 border-2 rounded-full border-green-breezy cursor-pointer text-green-breezy bg-child-container-breezy hover:text-child-container-breezy hover:bg-green-breezy transition duration-300" />
          </button>
        </div>
        <div className="p-4 overflow-y-auto flex-1 ml-4 mr-4">
          <div className="space-y-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalComponent;
