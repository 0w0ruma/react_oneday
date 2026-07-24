import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Nav = () => {

    const location = useLocation();

  return (
    <nav className='nav'>
        <Link 
            to='/'
            className={location.pathname === '/' ? 'nav_item active' : 'nav_item'}>
            홈
        </Link>
        <Link
            to='/class'
            className={location.pathname.includes === ('/class') ? 'nav_item active' : 'nav_item'}
        >
            클래스
        </Link>
    </nav>
  )
}

export default Nav

// useLocation(); : React-router에서 현재 사용자가 브라우저에서 보고 있는 URL주소창의 정보를 통쨰로 가져오는 아주 유용한 Hook 명령어

// location.pathname === '/' ? 'nav_item active' : 'nav_item' : 현재 주소가 루트값인지 물어보는 명령어(조건문) 참이면 : 클래스 이름을 'nav_item active' 로 지정 거짓: 'nav_item'로 지정

// location.pathname.includes === ('/class'): /class를 포함하고 있는지 있으면 참 없는지 없으면 거짓 