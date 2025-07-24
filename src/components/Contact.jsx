



import React from 'react';

const Contact = () => {


      const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "0a5c3ac0-ac41-43c4-83b2-c62019b549de");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };




  return (
    <div className='contact'>
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="name">Your Name</label>
          <input type="text" placeholder="Enter your name" name="name" id="name" />
        </div>

        <div>
          <label htmlFor="email">Your Email</label>
          <input type="email" placeholder="Enter your email" name="email" id="email" />
        </div>

        <div>
          <label htmlFor="message">Write your message here</label>
          <input as="textarea" name="message" id="message" rows="8" placeholder="Enter your message" />
        </div>

        <button type="submit">Submit now</button>
      </form>
    </div>
  );
};

export default Contact;
