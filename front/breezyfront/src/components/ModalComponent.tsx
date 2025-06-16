import React, { useRef, useState } from 'react';
import { ArrowUturnLeftIcon } from '@heroicons/react/24/solid';

interface ModalProps {
    isOpen: boolean;
    height?: string;
    width?: string;
    onClose: () => void;
    children: React.ReactNode;
}

const ModalComponent: React.FC<ModalProps> = ({ isOpen, height = '90%', width = '95%', onClose, children }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const [mouseDownOutside, setMouseDownOutside] = useState(false);

    if (!isOpen) return null;

    const handleMouseDown = (e: React.MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            setMouseDownOutside(true);
        } else {
            setMouseDownOutside(false);
        }
    };

    const handleMouseUp = (e: React.MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node) && mouseDownOutside) {
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50" onMouseDown={handleMouseDown} onMouseUp={handleMouseUp}>
            <div ref={modalRef} className="bg-white rounded-lg shadow-lg relative flex flex-col" style={{ width, height }}>
                <div className="p-4 mb-5 relative">
                    <button className="absolute top-2 left-2" onClick={onClose}>
                        <ArrowUturnLeftIcon className="size-8 border-2 rounded-full border-green-breezy cursor-pointer text-green-breezy hover:text-white hover:bg-green-breezy transition duration-300" />
                    </button>
                </div>
                <div className="p-4 overflow-y-auto flex-1 ml-4 mr-4">
                    <div className="space-y-4">{children}</div>
                </div>
            </div>
        </div>
    );
};

export default ModalComponent;
