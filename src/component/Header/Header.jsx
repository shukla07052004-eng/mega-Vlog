import React from 'react'
import {container, Logo, LogoutBtn} from '../index'
import {Link} from 'react-router-dom'
import {useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom'

function Header() {
  const authStatus = useSelector((state) => state.auth.Status)
  const navigate = useNavigate()

  const navItem = [
    {
      name: 'Home',
      slug: "/",
      active: true
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus
    },
    {
      name: "Signup",
      slug: "/Signup",
      active: !authStatus
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus
    },
    {
      name: "Add posts",
      slug: "/add-posts",
      active: authStatus
    },
  ]


  return (
    <header className='py-3 shadow bg-gray-500'>
      <Container>
        <nav className='flex'>
          <div className='mr-'>
             <Link to={'/'}>
              <Logo width='70px' />
             </Link>
          </div>
          <ul className='fles ml-auto'>
            {navItem.map((item) => item.active ? (
              <li key={item.slug}>
                <button onClick={() => navigate(item.slug)} className='px-4 py-2 inline-block text-white hover:bg-gray-600 rounded'>
                  {item.name}
                </button>
              </li>
            ) : null)}
            {/* if autsthStatus is true, then show the LogoutBtn component */}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )} 
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header