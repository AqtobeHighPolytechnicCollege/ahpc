import { Outlet, createRootRouteWithContext, useRouterState } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { BviProvider } from '@sk1llahh/react-bvi'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import Navbar from '../components/Navbar/Navbar.tsx'
import Footer from '../components/Footer/Footer.tsx'

import TanstackQueryLayout from '../integrations/tanstack-query/layout'

import type { QueryClient } from '@tanstack/react-query'
import NotFoundPage from "@/routes/NotFoundPage/NotFoundPage.tsx";

interface MyRouterContext {
  queryClient: QueryClient
}

const langToHtml: Record<string, string> = { ru: 'ru', kk: 'kk', en: 'en' }

function LangSync() {
    const { i18n } = useTranslation()
    useEffect(() => {
        document.documentElement.lang = langToHtml[i18n.language] ?? 'ru'
    }, [i18n.language])
    return null
}

function RootComponent() {
    const isAdmin = useRouterState({
        select: s => s.location.pathname.startsWith('/directorAdmin'),
    })

    return (
        <BviProvider>
            <LangSync />
            {!isAdmin && <Navbar />}
            <Outlet />
            <TanStackRouterDevtools />
            <TanstackQueryLayout />
            {!isAdmin && <Footer />}
        </BviProvider>
    )
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
    component: RootComponent,
    notFoundComponent: () => {
        return <NotFoundPage />
    },
})
