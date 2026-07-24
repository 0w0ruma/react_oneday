import React, { useEffect, useState } from 'react'
import ClassCard from '../component/ClassCard';
import { Link } from 'react-router-dom'

const HomePage = () => {

  const [classList, setClassList] = useState([]);

  // data.json를 불러와서 classList 넣어주기
  useEffect(()=>{
    // fetch('data.ison'): data.json 파일을 서버에서 가져와 줘
    fetch(`${import.meta.env.BASE_URL}data.json`)
    .then((res)=>{
      if(!res.ok){
        throw new Error('data.json 불러오기 실패')
        // res : 응답객체
        //res.ok : 성공했음., !res.ok: 실패했음
        //throw : "중지해라"
        //new Erorr() : data.json 불러오기 실패라는 객체를 만들어라
      }
      return res.json();
      //res.json() : 응답 안에 있는 json 데이터를 꺼내서
      //javascript 객체로 변환해줘
    })

    .then((data)=>{
      setClassList(data)
      //javascript객체로 변환데이터를 setClassList배열에 넣어주는 명령어
    })
    .catch((err) => console.error('데이터로드 에러 : ', err))
    // 작동도중 에러가 나타나면 에러메세지를 만들어 출력

  
  

  },[])


  return (
    <section className='sec_home_page'>
      <article className="best_class">
          <div className="inner">
            <h2>지금 인기있는 클래스</h2>
            <div className="card_list">
                {
                  classList.length > 0 ? 
                    classList.slice(0,3).map((item)=>(
                      <ClassCard key={item.id} item={item} />

                      // .slice(0,3) : 0부터 3개의 item을 불러옴
                    ))  

                  : <p>클래스를 불러오는 중입니다.....</p> 
                }
            </div>
          </div>
      </article>
      <article className="sec_category">
         <div className="inner">
            <h2>나에게 맞는 클래스를 찾아보세요</h2>
            <div className="category">
              <Link to='/class'>
                <img src={`${import.meta.env.BASE_URL}images/oneday01.jpg`} alt="드로잉" />
                <span>드로잉</span>
              </Link>
               <Link to='/class'>
                <img src={`${import.meta.env.BASE_URL}images/oneday10.jpg`} alt="요리" />
                <span>요리</span>
              </Link>
               <Link to='/class'>
                <img src={`${import.meta.env.BASE_URL}images/oneday05.jpg`} alt="디자인" />
                <span>디자인</span>
              </Link>
               <Link to='/class'>
                <img src={`${import.meta.env.BASE_URL}images/oneday08.jpg`} alt="사진" />
                <span>사진</span>
              </Link>
            </div>
          </div>
          <div className="btn_area">
            <Link to='/class' className='btn_view'>전체 클래스보기</Link>
          </div>
      </article>
    </section>
  )
}

export default HomePage