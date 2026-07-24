import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'


import './index.css'
import './App.css'
import './font.css'
import HomePage from './pages/HomePage'
import ClassPage from './pages/ClassPage'
import Header from './component/Header'

import { } from 'lucide-react'
// 아이콘을 불러 올때 사용하는 모듈 //npm i lucide-react

import { Swiper, SwiperSlide } from 'swiper/react';
// Swiper을 불러 올때 사용하는 모듈 //npm i Swiper


// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './assets/css/homepage.css'

// import required modules
import { EffectFade, Navigation, Pagination } from 'swiper/modules';
import DetailPage from './pages/DetailPage'

const App = () => {
  return (
    <>
      <Header />
      <article className='hero'>
        <Swiper
          spaceBetween={30}
          effect={'fade'}
          navigation={true}
          pagination={{
            clickable: true,
          }}
          modules={[EffectFade, Navigation, Pagination]}
          className="main_banner"
        >
          <SwiperSlide>
            <h1>월요일의 하루를 바꾸는 작은 경험</h1>
            <p>
              <span>지금, 나만의 취미를 시작해보세요.</span>
              <span>다양한 원데이 클래스를 만나보세요.</span>
            </p>
            <Link to='/class' className='btn_view'>클래스보러가기</Link>
          </SwiperSlide>
          <SwiperSlide>
            <h1>화요일의 하루를 바꾸는 작은 경험</h1>
            <p>
              <span>지금, 나만의 취미를 시작해보세요.</span>
              <span>다양한 원데이 클래스를 만나보세요.</span>
            </p>
            <Link to='/class' className='btn_view'>클래스보러가기</Link>
          </SwiperSlide>
          <SwiperSlide>
            <h1>수요일의 하루를 바꾸는 작은 경험</h1>
            <p>
              <span>지금, 나만의 취미를 시작해보세요.</span>
              <span>다양한 원데이 클래스를 만나보세요.</span>
            </p>
            <Link to='/class' className='btn_view'>클래스보러가기</Link>
          </SwiperSlide>
          <SwiperSlide>
            <h1>목요일의 하루를 바꾸는 작은 경험</h1>
            <p>
              <span>지금, 나만의 취미를 시작해보세요.</span>
              <span>다양한 원데이 클래스를 만나보세요.</span>
            </p>
            <Link to='/class' className='btn_view'>클래스보러가기</Link>
          </SwiperSlide>
        </Swiper>
      </article>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/class' element={<ClassPage />} />
        <Route path='/class/:id' element={<DetailPage/>} /> 
      </Routes>
    </>
  )
}

export default App