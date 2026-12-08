import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import Directorates from './directorates'
import Units from './units'
import Designation from './designation'

const Configuration = () => {
    return (
        <div className='w-full grid gap-0 p-4'>
            <Tabs defaultValue="directorates" className='grid gap-2'>
                <TabsList className="gap-4 w-full md:max-w-max">
                    <TabsTrigger value="directorates">
                        <div className='flex gap-1 items-center'>
                            <span className='hidden md:block'>Directorates</span>
                        </div>
                    </TabsTrigger>
                    <TabsTrigger value="units">
                        <div className='flex gap-1 items-center'>
                            <span className='hidden md:block'>Units</span>
                        </div>
                    </TabsTrigger>
                    <TabsTrigger value="designation">
                        <div className='flex gap-1 items-center'>
                            <span className='hidden md:block'>Designation</span>
                        </div>
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="directorates">
                    <Directorates />
                </TabsContent>
                <TabsContent value="units">
                    <Units />
                </TabsContent>
                <TabsContent value="designation">
                    <Designation />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default Configuration