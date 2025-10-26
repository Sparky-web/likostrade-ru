import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="AboutUs" id="aboutUs">
      <Image
        src="/img/AboutUs.jpg"
        alt=""
        className="background"
        fill
        style={{ objectFit: "cover", zIndex: -1 }}
      />
      <div className="container">
        <h2>О нас</h2>
        <div className="text">
          <p>
            Мы производим сборку электрических щитов и шкафов с автоматикой
            различной степени сложности.
          </p>
          <p>
            В нашей команде собраны конструктора, проектанты, сборщики высокой
            квалификации, за плечами которых многолетний успешный опыт в
            разработке, комплектовании, сборке, установке и пуске
            электроустановок &quot;под ключ&quot;.
          </p>
          <p>Сборка щитов &mdash; наша профессия.</p>
        </div>
      </div>
    </section>
  );
}
