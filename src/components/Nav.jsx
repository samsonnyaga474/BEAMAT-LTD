import { useLocation, Link } from 'react-router-dom'
import PillNav from './PillNav'
import logo from '../assets/logo.png'

const items = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

/** Map PillNav's href prop to react-router's `to` */
function RouterLink({ href, children, ...rest }) {
  return <Link to={href || '/'} {...rest}>{children}</Link>
}

export default function Nav() {
  const { pathname } = useLocation()

  return (
    <div className="nav-fixed">
      <PillNav
        logo={logo}
        logoAlt="Beamat Ltd"
        logoHref="/"
        items={items}
        activeHref={pathname}
        theme="dark"
        layout="joined"
        itemStyle="pill"
        hoverEffect="fill"
        indicator="dot"
        surface="glass"
        size="md"
        linkComponent={RouterLink}
      />
    </div>
  )
}
