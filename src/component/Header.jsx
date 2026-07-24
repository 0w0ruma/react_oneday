import React from 'react'
import { Link } from 'react-router-dom'
// Link 사용 할 떄 필요 //a
import { Menu, MonitorDot } from 'lucide-react'
// 아이콘을 불러 올때 사용하는 모듈 //npm i lucide-react

import '../assets/css/header.css'
import logo from '../../public/images/logo.png'
import Nav from './Nav'


const Header = () => {
    return (
        <header className='header'>
            <div className="inner">
                <h1 className='logo'>
                    <Link to='/' target='_blank'>
                        <img src={`${import.meta.env.BASE_URL}images/logo.png`} />
                        <span className='ir_pm'>원데이 클래스</span>
                    </Link>
                </h1>
                <Nav />
                <nav className='util_area'>
                    <Link
                        to='/class'
                        className='util_link'
                    >
                        <MonitorDot /> 문의하기
                    </Link>
                    <button className='util_menu'>
                        <Menu /> 메뉴
                    </button>
                </nav>
            </div>
        </header>
    )
}

export default Header
//  <img src={`${import.meta.env.BASE_URL}`} />
// public 안에 있는 걸 불러올 수 있음
{/* import: 현재 모듈에 대한 정보를 담고 있는 객체를 가지고 오라는 명령어 
    meta : 정보에 대한 정보, 부가정보를 말함
    env : 개발환경, 환경변수들이 여기에 들어있어요
    BASE_URL : 루트{/}, 프로젝트의 기본 주소
                
                */}
{/* = <img src={logo} alt="로고이미지" /> */ }