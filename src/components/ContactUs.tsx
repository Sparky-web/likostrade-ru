"use client";

import { useState } from "react";
import Image from "next/image";

export default function Order() {
  const [name, setName] = useState("");
  const [contacts, setContacts] = useState("");
  const [message, setMessage] = useState("");

  const onSend = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      if (!name || !contacts) {
        alert("Заполните обязательные поля");
        return;
      }

      const response = await fetch(
        "https://n8n.studentto.ru/webhook/likostrade-ru",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            phone: contacts,
            message,
          }),
        },
      );

      if (response.ok) {
        alert("Ваша заявка успешно отправлена");
        setName("");
        setContacts("");
        setMessage("");
      } else {
        throw new Error("Server error");
      }
    } catch {
      alert("При отправке формы произошла ошибка");
    }
  };

  return (
    <section className="ContactUs" id="contactUs">
      <Image
        src="/img/ContactUs.jpg"
        alt=""
        className="background"
        fill
        style={{ objectFit: "cover", zIndex: -1 }}
      />
      <div className="container">
        <h2>Оставить заявку</h2>
        <div className="wrap">
          <div className="card-white">
            <div className="wrap">
              <h5>Мы вам перезвоним</h5>
              <p>
                Сообщите нам свои контакты и наш менеджер ответит на ваши
                вопросы и поможет сделать заказ
              </p>
              <Image
                src="/img/contact-us-pattern.png"
                alt=""
                width={350}
                height={200}
              />
            </div>
          </div>
          <div className="card-black">
            <form onSubmit={onSend}>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Ваше имя"
              />
              <input
                value={contacts}
                onChange={(e) => setContacts(e.target.value)}
                type="text"
                placeholder="Ваш телефон"
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                cols={30}
                rows={10}
                placeholder="Детали заказа"
              />
              <button type="submit">Оставить заявку</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
