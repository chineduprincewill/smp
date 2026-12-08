import React from 'react'
import { Badge } from '../components/ui/badge'
import Logo from '../components/logo'
import Footer from '../components/footer'
import AppLogo from '../components/app-logo'

const LeftBanner = ({ gotoDownoad }) => {
    return (
        <div className='flex flex-col items-center justify-center'>
            <div className="grid gap-4 px-3 py-3 md:pl-8 lg:pl-16 pr-2">
                <div className='max-w-max p-1 bg-white/10 rounded-full'>
                    <AppLogo />
                </div>
                <Badge 
                    variant="outline" 
                    className="max-w-max bg-brand/10 border-accent/30 px-4 py-2 text-muted-foreground dark:text-brand text-sm font-medium"
                >
                    SMP | Staff Management Portal
                </Badge>
                <h1 className="font-extralight leading-tight md:text-xl">
                    <span className="text-2xl md:text-4xl lg:text-6xl gradient-title font-semibold ">Run your staff appraisal <span className='text-transparent bg-clip-text bg-gradient-to-r from-accent via-brand to-brand'>with little or no hassle</span></span>
                </h1>
                <p className="text-lg md:text-xl max-w-md font-extralight">
                Bring staff records and performance into one calm workspace — so HR can spend time on people, not spreadsheets.
                </p>
                <Footer />
            </div>
        </div>
    )
}

export default LeftBanner