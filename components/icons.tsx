import React from 'react';

export const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

export const ImageIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

export const MicIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-14 0m7 7v3m0 0H9m4 0h-2m-2-6a7 7 0 014 0" />
  </svg>
);

export const YoutubeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
    </svg>
);

export const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z" />
    </svg>
);

export const TiktokIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.349 7.424c-0.179-0.03-0.354-0.052-0.528-0.065v-2.285c0-1.151-0.938-2.089-2.089-2.089h-3.414c-1.151 0-2.09 0.938-2.09 2.089v7.942c0 0.825-0.672 1.497-1.497 1.497s-1.497-0.672-1.497-1.497c0-3.351 2.723-6.074 6.074-6.074 0.528 0 1.042 0.068 1.536 0.199v2.22c-0.495-0.13-1.009-0.199-1.536-0.199-2.152 0-3.901 1.749-3.901 3.901s1.749 3.901 3.901 3.901c2.151 0 3.901-1.749 3.901-3.901v-3.96c1.178 0.179 2.126 0.771 2.822 1.595 0.729 0.865 1.137 1.946 1.137 3.091 0 2.651-2.149 4.8-4.8 4.8s-4.8-2.149-4.8-4.8c0-0.344 0.046-0.676 0.12-0.999h-2.189c-0.059 0.327-0.093 0.659-0.093 1.002 0 3.847 3.125 6.972 6.972 6.972s6.972-3.125 6.972-6.972c0-2.143-0.985-4.073-2.56-5.32z" />
    </svg>
);

export const ZaloIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M21.5,4.5C21.5,4.5,21.5,4.5,21.5,4.5c-1-1.2-2.4-2.1-4-2.7c-2.3-0.9-4.8-1.1-7.2-0.5c-4.3,1.1-7.4,4.9-7.8,9.4 C2.3,15.6,4.6,20,9,21.7c1.1,0.4,2.2,0.6,3.3,0.6c3.2,0,6.2-1.5,8.1-4c1.6-2.1,2.3-4.7,2-7.4C22.2,8.8,22,6.5,21.5,4.5z M10.8,17.2 c-0.5,0.8-1.4,1-2.2,0.5c-0.8-0.5-1-1.4-0.5-2.2c0.2-0.3,0.4-0.5,0.7-0.7l4.9-5.1c0,0,0,0,0,0L10.8,17.2z M17.2,14.5 c-0.5,0.8-1.4,1-2.2,0.5c-0.8-0.5-1-1.4-0.5-2.2c0.2-0.3,0.4-0.5,0.7-0.7l1.9-2L17.2,14.5z"/>
    </svg>
);

export const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);