import React from 'react'
import {} from 'lucide-react'
import { Link } from 'react-router-dom'

const ClassCard = ({item}) => {
  return (
    <article className='card'>
        <figure>
            <img src={item.image} alt={item.title} />
        </figure>
        <div className="card_content">
            <p className='card_category'>{item.category}</p>
            <h3>{item.title}</h3>
            <p className='desc'>{item.shortDesc}</p>
            <p><span>강사 : </span>{item.teacher}</p>
            <p><span>가격 : </span>{item.price}</p>

            <div className="btn_area">
                <Link to={`/class/${item.id}`} className='btn_detail'>상세보기</Link>
            </div>

        </div>
    </article>
  )
}

export default ClassCard