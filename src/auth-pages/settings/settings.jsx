import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import { LockKeyhole, User } from 'lucide-react';
import ProfileUpdate from './profile-update';
import PasswordUpdate from './password-update';

const Settings = () => {

    const { token, user, record } = useContext(AppContext);

    return (
        <div className='w-full grid gap-4 p-4'>
            <div className='w-full flex p-2 justify-between items-center rounded-lg'>
                <span className='text-xl font-extralight'>Profile settings</span>
            </div>
            <Tabs defaultValue="profile-update" className='grid gap-2'>
                <TabsList className="gap-4 w-full md:max-w-max">
                    <TabsTrigger value="profile-update">
                        <div className='flex gap-1 items-center'>
                            <User size={16} />
                            <span className='hidden md:block'>Profile update</span>
                        </div>
                    </TabsTrigger>
                    <TabsTrigger value="password-update">
                        <div className='flex gap-1 items-center'>
                            <LockKeyhole size={16} />
                            <span className='hidden md:block'>Password update</span>
                        </div>
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="profile-update">
                    <ProfileUpdate />
                </TabsContent>
                <TabsContent value="password-update">
                    <PasswordUpdate />
                </TabsContent>
            </Tabs>
        </div>
    );
}

export default Settings