'use client'

import IconButton from '@/ui/icon-button/icon-button';

import { GoogleIcon, OutlookIcon } from '@/ui/icon';
import { signIn } from 'next-auth/react';

export default function ListSignInProviders() {
    return (
        <div className='flex gap-x-xxs w-full'>
            <IconButton variant='ghost'
                aria-label='Sign in with Google'
                className='!shrink border border-neutral rounded-xs w-full'
                onClick={() => signIn('google')}
            >
                <GoogleIcon />
            </IconButton>
            <IconButton variant='ghost'
                aria-label='Sign in with Outlook'
                className='!shrink  border border-neutral rounded-xs w-full'
                onClick={() => signIn('azure-ad-b2c')}
            >
                <OutlookIcon />
            </IconButton>
        </div>
    )
}