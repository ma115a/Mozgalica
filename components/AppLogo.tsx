

import React from 'react'
import Logo from '@/assets/logo.svg'


interface AppLogoProps {
    size?: number;
}


export function AppLogo({ size = 64 }: AppLogoProps) {
    return (
        <Logo width={size} height={size} />
    )
}
