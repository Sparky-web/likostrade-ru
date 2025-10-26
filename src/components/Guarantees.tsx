import Image from "next/image";

export default function Guarantees() {
  const data = [
    {
      name: "Специалисты",
      text: "За 8 лет работы у нас образовался штаб лучших, квалифицированных специалистов, каждый из которых хорошо знает свое дело.",
      img: "/img/shield.svg",
    },
    {
      name: "Довольные клиенты",
      text: "У нас десятки довольных клиентов, среди которых множество крупных компаний, на чьих заводах работает наше оборудование",
      img: "/img/star.svg",
    },
    {
      name: "Надежность",
      text: "Мы гарантируем качественную сборку и пусконаладку нашего оборудования, с нами вы можете быть уверены в надежности",
      img: "/img/shield2.svg",
    },
  ];

  return (
    <section className="Guarantees" id="guarantees">
      <div className="container">
        <h2>Гарантии</h2>
        <div className="wrap">
          {data.map((el, i) => (
            <div className="card" key={i}>
              <Image src={el.img} alt="" width={48} height={48} />
              <h5>{el.name}</h5>
              <p>{el.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
