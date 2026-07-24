import React, { useEffect, useState } from 'react'
// URL의 파라미터(:id)를 읽어오기 위해 useParams, 페이지 이동을 위해 Link를 불러옵니다.
import { Link, useParams } from 'react-router-dom'
import '../assets/css/detailpage.css'

const DetailPage = () => {
  // 1. URL 주소창에서 id 값을 추출합니다. (예: /class/1 이면 id는 "1" 문자열이 됨)
  const { id } = useParams();

  // 2. 컴포넌트 내부 상태(State) 선언
  const [selectedClass, setSelectedClass] = useState(null); // URL의 id와 일치하는 클래스 객체를 담을 공간
  const [activeTab, setActiveTab] = useState('소개');        // (선택 사항) 탭 메뉴 활성화 상태
  const [loading, setLoading] = useState(true);              // 데이터를 불러오는 중인지 여부 (초기값: true)

  // 3. 페이지가 열리거나 URL의 id가 바뀔 때 실행되는 부라우저 효과
  useEffect(() => {
    // public 폴더 내의 data.json 파일을 불러옵니다.
    fetch(`${import.meta.env.BASE_URL}data.json`)
      .then((res) => {
        // 응답 상태가 정상(ok)이 아니면 에러를 던집니다.
        if (!res.ok) throw new Error('데이터를 가져오지 못했습니다.');
        return res.json(); // 응답 데이터를 JSON 형태로 변환
      })
      .then((data) => {
        // URL에서 가져온 id는 문자열 형태이므로 Number(id)로 숫자로 변환하여 비교합니다.
        const found = data.find((item) => item.id === Number(id));
        
        setSelectedClass(found); // 찾은 데이터(객체)를 상태에 저장
        setLoading(false);       // 데이터 로딩 완료!
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);       // 에러가 발생해도 로딩 상태는 종료
      });
  }, [id]); // 의존성 배열에 [id]를 넣으면, 다른 상세 페이지로 이동했을 때 데이터를 다시 불러옵니다.

  // 4. [화면 조건부 렌더링 1] 데이터를 불러오는 중일 때 보여줄 화면
  // ※ useEffect 내부가 아닌 컴포넌트 메인 영역에 작성해야 브라우저에 표시됩니다.
  if (loading) {
    return <div className="page">로딩 중.....</div>;
  }

  // 5. [화면 조건부 렌더링 2] 로딩은 끝났지만 해당 id의 클래스 데이터가 없을 때 보여줄 화면
  // ※ return 키워드가 반드시 들어가야 JSX 화면이 정상 출력됩니다.
  if (!selectedClass) {
    return (
      <div className="page">
        <h2>해당 클래스 정보를 찾을 수 없습니다.</h2>
        {/* /class 페이지로 안전하게 돌아갈 수 있는 링크 제공 */}
        <Link to="/class" className="main_btn">목록으로 가기</Link>
      </div>
    );
  }

  // 6. [화면 정상 렌더링] 데이터를 성공적으로 찾았을 때 보여줄 상세 화면
  return (
    <div>
      <section className="sec_detail_page">
        <div className="inner">
          {/* 찾은 클래스의 제목 출력 */}
          <h2>{selectedClass.title}</h2>
          
          <section className="contents">
            {/* 찾은 클래스의 이미지 출력 */}
            <img 
              src={`${import.meta.env.BASE_URL}${selectedClass.image}`} 
              alt={selectedClass.title}
            />
            <article className='cont_area'>
                <p className='info'><strong>카테고리 : </strong>{selectedClass.category}</p>
                <p className='info'><strong>강사 : </strong>{selectedClass.teacher}</p>
                <p className='info'><strong>가격 : </strong>{selectedClass.price}</p>
                <div className="tab_menu">
                    {
                    ['소개','준비물','후기'].map((tab)=>(
                        <button
                        key={tab}
                        className={activeTab === tab ? 'tab_btn active' : 'tab_btn'}
                        onClick={()=>setActiveTab(tab)}
                        >{tab}</button>
                    ))
                    }
                </div>
                <div className="tab_content">
                    {activeTab === '소개' && <p>{selectedClass.intro}</p>}
                    {activeTab === '준비물' && <p>{selectedClass.prepare}</p>}
                    {activeTab === '후기' && <p>{selectedClass.review}</p>}
                    {/* 조건 && 참  && : 조건이 참이면 오른쪽문을 실행해라. */}
                </div>
            </article>
          </section>

          <section className='btn_area'>
            <Link to='/class' className='btn_list'>목록으로 돌아가기</Link>
          </section>
        </div>
      </section>
    </div>
  );
};

export default DetailPage;