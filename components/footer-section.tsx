import Link from 'next/link'
import {
    Linkedin,
    Mail,
    Globe,
    MessageCircle,
} from 'lucide-react'

const TwitterIcon = ({ className }: { className?: string }) => (
    <svg 
        fill="none" 
        viewBox="0 0 1200 1227" 
        className={className}
    >
        <path 
            fill="currentColor" 
            d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026ZM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z"
        />
    </svg>
)

const GithubIcon = ({ className }: { className?: string }) => (
    <svg 
        viewBox="0 0 1024 1024" 
        fill="none" 
        className={className}
    >
        <path 
            fillRule="evenodd" 
            clipRule="evenodd" 
            d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" 
            transform="scale(64)" 
            fill="currentColor"
        />
    </svg>
)

const links = [
    {
        title: 'Features',
        href: '#features',
    },
    {
        title: 'Pricing',
        href: '#pricing',
    },
    {
        title: 'About',
        href: '#about',
    },
    {
        title: 'Contact',
        href: '#contact',
    },
    {
        title: 'Privacy',
        href: '#privacy',
    },
    {
        title: 'Terms',
        href: '#terms',
    },
]

const socialLinks = [
    {
        icon: TwitterIcon,
        href: 'https://x.com/Selfin_app_',
        label: 'Twitter',
    },
    {
        icon: Linkedin,
        href: 'https://www.linkedin.com/company/selfinltd/',
        label: 'LinkedIn',
    },
    {
        icon: GithubIcon,
        href: '$',
        label: 'GitHub',
    },
    {
        icon: Mail,
        href: 'mailto:hello@selfin.app',
        label: 'Email',
    },
    {
        icon: MessageCircle,
        href: '$',
        label: 'Discord',
    },
    {
        icon: Globe,
        href: 'https://selfin.app/',
        label: 'Website',
    },
]

export default function FooterSection() {
    return (
        <footer className="relative z-10 py-16 md:py-24 border-t border-white/10">
            <div className="mx-auto max-w-6xl px-6">
                {/* Logo */}
                <Link
                    href="/"
                    aria-label="Selfin Home"
                    className="mx-auto block size-fit mb-8"
                >
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-2xl font-semibold text-white tracking-tight">
                            𝓢𝓮𝓵𝓯𝓲𝓷
                        </span>
                    </div>
                </Link>

                {/* Navigation Links */}
                <div className="my-8 flex flex-wrap justify-center gap-6 text-sm">
                    {links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.href}
                            className="text-white/60 hover:text-[#d6ff00] transition-colors duration-150"
                        >
                            <span>{link.title}</span>
                        </Link>
                    ))}
                </div>

                {/* Social Links */}
                <div className="my-8 flex flex-wrap justify-center gap-6">
                    {socialLinks.map((social, index) => {
                        const Icon = social.icon
                        return (
                            <Link
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                className="text-white/60 hover:text-[#d6ff00] transition-colors duration-150"
                            >
                                <Icon className="size-5" />
                            </Link>
                        )
                    })}
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-8 border-t border-white/5">
                    <p className="text-white/40 text-center text-sm">
                        © {new Date().getFullYear()} Selfin. All rights reserved.
                    </p>
                    <p className="text-white/30 text-center text-xs mt-2">
                        Building the first AI bank. Backed by Y Combinator.
                    </p>
                </div>
            </div>
        </footer>
    )
}

