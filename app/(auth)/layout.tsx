import React, { ReactNode } from 'react'

function layout({ children }: { children: ReactNode }) {
    return (<div className="relativ flex h-screen w-full flex col items-center justify-center">layout
        <div className="mt-12">
            {children}
        </div>
    </div>
    )
}

export default layout