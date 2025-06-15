import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/solid';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalComponent: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg relative w-[90%] max-w-[700px] h-[80%] max-h-[500px] flex flex-col">
        <div className="p-4 relative">
          <button className="absolute top-2 left-2 text-gray-500 hover:text-black" onClick={onClose}>
            <XMarkIcon className="size-6 cursor-pointer text-green-breezy hover:text-white transition duration-300" />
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
