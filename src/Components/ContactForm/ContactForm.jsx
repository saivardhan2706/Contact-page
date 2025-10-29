import Button from "../Button/Button";
import styles from "./ContactForm.module.css";
import { MdMessage } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import React, { useState } from "react";


const ContactForm = () => {


  const [name, setName] = useState("Anshu");
  const [email, setEmail] = useState("support@dosomecoding.com");
  const [text, setText] = useState("Subscribe to this channel");

  const onSubmit = (event) => {
    event.preventDefault();

    setName(event.target[0].value);
    setEmail(event.target[1].value);
    setText(event.target[2].value);
  };
  return (
    <section className={styles.container}>
      <div className={styles.contact_form}>
        <div className={styles.top_button}>
          <Button icon={<MdMessage fontSize="24px" />} text="VIA SUPPORT CHAT" />
          <Button text="VIA CALL" icon={<IoCall fontSize="24px" />} />
        </div>

        <Button
          isOutline={true}
          text="VIA EMAIL FORM"
          icon={<MdEmail fontSize="24px" />}
        />

        <form onSubmit={onSubmit}>
          <div className={styles.form_container}>
            <label htmlFor="name">Name</label>
            <input id="name" type="text" name="name" />
          </div>

          <div className={styles.form_container}>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" name="email" />
          </div>

          <div className={styles.form_container}>
            <label htmlFor="text">Text</label>
            <textarea id="text" name="text" rows="5" />
          </div>
        <div style={{
          display:"flex",
          justifyContent:"end"}}>
         <Button text="Submit" type="submit" />
        </div>
         <div>{name + " " + email + " " + text}</div>
        </form>
      </div>

      <div className={styles.contact_image}>
        <img src="Contact-image.png" alt="contact image" />
      </div>
    </section>
  );
};

export default ContactForm;
