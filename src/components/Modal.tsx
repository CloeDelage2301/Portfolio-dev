import React from 'react';

interface ModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ isOpen, title, onClose, children }: ModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-[#FFFFFF] border-2 border-[#050505] rounded-2xl max-w-2xl w-full p-6 shadow-[6px_6px_0px_#050505]">
        <div className="flex items-center justify-between border-b-2 border-[#050505]/15 pb-3 mb-4">
          <h3 className="text-3xl font-black text-[#050505]">{title}</h3>
          <button
            onClick={onClose}
            className="px-3.5 py-1 rounded-full bg-[#F4EDE8] border-2 border-[#050505] font-medium hover:bg-[#E983A8]"
          >
            Fermer ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}