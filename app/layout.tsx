import type { Metadata } from 'next';
import { Caveat, Fraunces } from 'next/font/google';
import '@/app/src/style/globals.css';
import Header from '@/app/src/layout_components/header';
import Footer from '@/app/src/layout_components/footer';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import ReduxProvider from '@/app/reduxProvider';
import { SidebarProvider } from '@/app/src/components/ui/sidebar';
import { TooltipProvider } from '@/app/src/components/ui/tooltip'
import GlobalDataLoader from '@/app/global_data_loader';
import LayoutContent from '@/app/layout_content';
import { getBuildState } from '@/app/src/store/build_state';
config.autoAddCss = false;

const display = Fraunces({ subsets: ['latin', 'latin-ext'], variable: '--font-fraunces', preload: false });
const hand = Caveat({ subsets: ['latin', 'latin-ext'], variable: '--font-caveat', preload: false });

export const metadata: Metadata = {
    title: 'ZrilicH',
    description: 'A collection of websites and mobile apps designed, built and shipped by ZrilicH.',
	icons: {
		icon: [
			{ url: '/favicon/favicon.ico', type: 'image/x-icon', rel: 'icon' },
			{ url: '/favicon/favicon-512x512.png', type: 'image/png', rel: 'icon', sizes: '512x512' },
			{ url: '/favicon/favicon-192x192.png', type: 'image/png', rel: 'icon', sizes: '192x192' },
			{ url: '/favicon/favicon-32x32.png', type: 'image/png', rel: 'icon', sizes: '32x32' },
			{ url: '/favicon/favicon-16x16.png', type: 'image/png', rel: 'icon', sizes: '16x16' }
		],
		shortcut: '/favicon/favicon.ico',
		apple: [
			{ url: '/favicon/apple-touch-icon.png', type: 'image/png', rel: 'apple-touch-icon', sizes: '180x180' },
		]
	}
};

export default async function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
	const preloadedState = await getBuildState();

	return (
		<html lang='en' data-scroll-behavior='smooth' suppressHydrationWarning>
			<head>
				<script
					dangerouslySetInnerHTML={{
						__html: `(function () { try { var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)'); var theme = localStorage.getItem('theme'); if (theme === null) { theme = mediaQuery.matches ? 'dark' : 'light'; localStorage.setItem('theme', theme); } document.documentElement.classList.toggle('dark', theme === 'dark'); } catch (error) {} })();`,
					}}
				/>
			</head>
			<body
				className={`${display.variable} ${hand.variable} bg-background text-foreground font-sans transition-colors duration-500 antialiased`}
			>
				<SidebarProvider
					defaultOpen={false}
					className='flex-col'
				>
					<ReduxProvider preloadedState={preloadedState}>
						<GlobalDataLoader />
						<TooltipProvider>
							<LayoutContent>
								<Header />
								{children}
								<Footer />
							</LayoutContent>
						</TooltipProvider>
					</ReduxProvider>
				</SidebarProvider>
			</body>
		</html>
	);
}
