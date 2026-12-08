import React from 'react'

const AppLogo = () => {
    return (
        <div className="flex items-center gap-2 border-4 rounded-full px-2 border-muted-foreground dark:border-brand">
            <span className="uppercase text-2xl text-transparent bg-clip-text bg-gradient-to-r from-foreground/50 via-accent to-foreground dark:from-accent dark:via-brand dark:to-brand font-extrabold">smp</span>
        </div>
    )
}

export default AppLogo