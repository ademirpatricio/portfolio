import { Link } from 'react-router-dom'
import { useLocalizedPath } from '../../hooks/useLang'

function NavLink({
  href,
  children,
  variant = 'default',
  onClick,
}) {
  const lp = useLocalizedPath()

  const variants = {
    default: `
      nav-link
      text-[15px]
      leading-[1.5]
      font-medium
      text-white
      transition
      hover:text-stellar-white
      cursor-pointer
    `,

    cta: `
      nav-cta
      inline-flex
      items-center
      gap-2
      text-[14px]
      rounded-btn
      bg-cosmic-blue
      px-5
      py-2
      font-bold
      text-white
      transition
      hover:bg-cosmic-blue-light
    `,
  }

  // Anchor links (#) and external URLs stay as <a>
  const isExternal = href?.startsWith('http') || href?.startsWith('#')

  if (isExternal) {
    return (
      <li>
        <a href={href} onClick={onClick} className={variants[variant]}>
          {children}
        </a>
      </li>
    )
  }

  return (
    <li>
      <Link to={lp(href)} onClick={onClick} className={variants[variant]}>
        {children}
      </Link>
    </li>
  )
}

export default NavLink
