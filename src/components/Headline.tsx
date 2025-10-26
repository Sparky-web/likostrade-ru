import Image from "next/image";

export default function Headline() {
  return (
    <header className="Headline">
      <Image
        className="background"
        src="/img/Headline.jpg"
        alt=""
        fill
        style={{ objectFit: "cover" }}
      />
      <div className="container">
        <h1>Нужны электрические щиты с автоматикой?</h1>
        <p>
          Мы изготовим электрические шкафы любой сложности, просто оставьте
          заявку и наш специалист вас проконсультирует.
        </p>
        <a href="#services">
          <button>Узнать больше</button>
        </a>
      </div>
    </header>
  );
}
