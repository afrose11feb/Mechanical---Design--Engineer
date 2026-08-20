import React from 'react';
import { CadEngineeringDiagram, DiagramType } from './CadEngineeringDiagrams';

interface CadPlaceholderImageProps {
  type: DiagramType;
  title: string;
  variant?: 'card' | 'modal';
}

export const CadPlaceholderImage: React.FC<CadPlaceholderImageProps> = ({
  type,
  title,
  variant = 'card',
}) => {
  return (
    <div className="w-full h-full">
      <CadEngineeringDiagram type={type} title={title} variant={variant} />
    </div>
  );
};
