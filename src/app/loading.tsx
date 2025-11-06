import './globals.css'
import { ReactNode } from 'react'


export const metadata = {
title: 'Next.js Loading UI Example',
description: 'Loading screen + skeleton + transitions',
}


export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="en">
<body>
<div className="app-shell">
<header className="site-header">
<div className="brand">Brand</div>
<nav className="nav">Home · Docs · Contact</nav>
</header>


<main className="content">{children}</main>


<footer className="site-footer">© {new Date().getFullYear()} Example</footer>
</div>
</body>
</html>
)
}