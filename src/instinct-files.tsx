import type { ReactNode } from 'react';

/* Standalone versions of the two layout wrappers the hosted build supplied.
   Same markup, so the page renders identically without the host package. */
export function FileCard({ children }: { children: ReactNode }) {
    return (
        <div dir="auto" className="file-card" data-width="fluid">
            {children}
        </div>
    );
}

export function Closing({ children }: { children: ReactNode }) {
    return <p className="file-closing">{children}</p>;
}
