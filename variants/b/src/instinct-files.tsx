import type { ReactNode } from 'react';

/* Standalone versions of the two layout wrappers the hosted build supplied.
   Same markup, so the page renders identically without the host package. */
export function FileCard({ children }: { children: ReactNode }) {
    return (
        <main dir="auto" className="file-card" data-width="fluid">
            {children}
        </main>
    );
}

export function Closing({ children }: { children: ReactNode }) {
    return <footer className="file-closing">{children}</footer>;
}
