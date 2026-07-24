import React, { useState } from 'react'
import classData from '../data/data.json'
import '../assets/css/classpage.css'
import ClassCard from '../component/ClassCard';


const ClassPage = () => {

  const [selectedCategory, setSelectedCategory] = useState('전체');
  const category = ['전체', '요리', '미술', '디자인', '사진']
  const fiterData =  selectedCategory === '전체' ? classData 
                    : classData.filter((item)=>item.category === selectedCategory)
  //selectedCategory === '전체' : 조건
  //참 : classData (data.json) 10개를 가지게 됨
  //거짓 : item.category === selectedCategory
  //결과 : filterData에 넣어주시면 됩니다

  return (
    <section className='sec_class_page'>
      <div className="inner">
        <h2>클래스 목록</h2>
        <div className="tab_menu">
          {
            category.map((category)=>(
              <button 
              
                key={category}
                className={selectedCategory === category ? 'tab-btn active' : 'tab_btn'}
                onClick={()=>setSelectedCategory(category)}
              >
                {category}
              </button>
            ))
          }
          </div>
        <div className="tab_list">
          {
            fiterData.map((item)=>(
              <ClassCard key={item.id} item={item} />
            ))
          }
        </div>
      </div>
    </section>
  )
}

export default ClassPage