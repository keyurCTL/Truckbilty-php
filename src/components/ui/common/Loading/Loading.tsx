// src/components/Loader.tsx
import React from 'react';
import ReactDOM from 'react-dom';
import Lottie from 'lottie-react';
import loader from './loader.json'; // Update the path to your Lottie JSON file
import { cn } from '../../../../lib/utils';

// Loader Component
const Loader: React.FC = () => {
  return ReactDOM.createPortal(
    <div className="fixed inset-0 flex items-center justify-center bg-transparent z-50">
      <Lottie animationData={loader} loop={true} className={cn("w-56")} />
    </div>,
    document.body
  );
};

export default Loader;
