"use client";

import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function SampleNextArrow(props: {
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    >
      <img
        src="https://img.icons8.com/windows/32/000000/right.png"
        alt="next"
      />
    </div>
  );
}

function SamplePrevArrow(props: {
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", left: "-35px" }}
      onClick={onClick}
    >
      <img src="https://img.icons8.com/windows/32/000000/left.png" alt="prev" />
    </div>
  );
}

export default function Works() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  const data = [
    {
      name: "ВРУ",
      date: "15.08.2025",
      img: "/img/ВРУ.jpg",
    },
    {
      name: "Шкаф управления компрессором",
      date: "22.06.2025",
      img: "/img/упр.компрессором.jpg",
    },
    {
      name: "Шкаф управления вентеляцией",
      date: "10.04.2025",
      img: "/img/Вентеляция.jpg",
    },
    {
      name: "Шкаф с АВР",
      date: "05.09.2025",
      img: "/img/image 1.jpg",
    },
  ];

  return (
    <section className="Works" id="works">
      <div className="container">
        <h2>Наши работы</h2>
        <Slider {...settings}>
          {data.map((el, i) => (
            <div className="wrap" key={i}>
              <div className="card">
                <div className="img-wrap">
                  <Image
                    src={el.img}
                    alt={el.name}
                    fill
                    style={{ objectFit: "cover", zIndex: -999 }}
                  />
                </div>
                <div className="bottom">
                  <div>
                    <h3>{el.name}</h3>
                    <p>Сделанно: {el.date}</p>
                  </div>
                  <a href="#contactUs">
                    <button>Оставить заявку</button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
